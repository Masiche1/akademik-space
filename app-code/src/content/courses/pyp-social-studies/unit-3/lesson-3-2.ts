import type { Lesson } from "../../../types.ts";
import { mcqQ, openQ } from "../helpers.ts";

export const lesson32: Lesson = {
  id: "pypss-u3-lesson-3-2",
  code: "3-2",
  title: "Past, Present and Future",
  goal: "I CAN use sources to learn about the past, describe how things change over time, and connect historical events to today.",
  standards: [
    "PYP Social Studies: People and time, place and space",
    "PYP transdisciplinary theme: Where We Are in Place and Time",
    "PYP approaches to learning: Research",
  ],
  vocabulary: [
    {
      term: "History",
      definition:
        "The study of past events and the people who experienced them.",
    },
    {
      term: "Source",
      definition:
        "Evidence about the past, such as objects, photos, stories, letters or buildings.",
    },
    {
      term: "Continuity",
      definition: "Something that stays the same over time.",
    },
    {
      term: "Change",
      definition: "Something that becomes different over time.",
    },
    {
      term: "Evidence",
      definition: "Information that supports an idea about the past.",
    },
    {
      term: "Perspective",
      definition: "The viewpoint of the person who created a source.",
    },
  ],
  concepts: [
    {
      id: "pypss-u3-historical-sources",
      title: "Historical sources and evidence",
      skill:
        "Identify sources of historical evidence and explain how they help us learn about the past.",
      lesson: {
        sections: [
          {
            heading: "Sources tell stories",
            body: "We cannot visit the past, so we use **sources**: photos, letters, tools, clothes, buildings, stories and records. Each source gives clues, but none tells the whole story by itself. Historians compare many sources to build an understanding.",
          },
          {
            heading: "Sources have perspectives",
            body: "Every source was made by someone for a reason. A photograph may show a celebration but not the hard work before it. A letter may express one person's feelings, not everyone's. Good historians ask: Who made this? Why? What might be missing?",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypss-u3-l32-c1-q1",
          "foundation",
          "Which is a historical source?",
          [
            ["a", "A guess about the past"],
            ["b", "An old photograph"],
            ["c", "A toy from the future"],
            ["d", "A newspaper tomorrow"],
          ],
          "b",
          [
            [
              "definition",
              "Source",
              "A source is evidence from the past used to learn what happened.",
            ],
          ],
          [
            [
              "An old photograph is evidence; guesses and future items are not historical sources.",
              1,
              "B",
            ],
          ],
          "**(b)** An old photograph",
          ["Confusing guesses or future objects with sources."],
        ),
        openQ(
          "pypss-u3-l32-c1-q2",
          "core",
          2,
          "Name two types of historical sources.",
          [
            [
              "definition",
              "Sources",
              "Sources include objects, images, documents, buildings and oral stories.",
            ],
          ],
          [
            ["Name one source type such as photographs or letters.", 1, "M"],
            [
              "Name a second type such as tools, buildings or oral stories.",
              1,
              "A",
            ],
          ],
          "Examples: photos, letters, tools, clothing, buildings, diaries, recordings.",
          {
            commonErrors: [
              "Naming only one type.",
              "Listing modern media without historical connection.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l32-c1-q3",
          "challenge",
          3,
          "Explain why historians compare several sources instead of trusting one.",
          [
            [
              "principle",
              "Evidence comparison",
              "Each source has limits and bias; comparison gives a fuller picture.",
            ],
            [
              "context",
              "Example",
              "A photo shows an event, but letters may explain why it happened.",
            ],
          ],
          [
            ["One source may be incomplete or biased.", 1, "M"],
            ["Different sources can confirm or challenge each other.", 1, "M"],
            [
              "Conclude that comparison makes conclusions more reliable.",
              1,
              "A",
            ],
          ],
          "Comparing sources balances their limits and biases, producing a more reliable understanding.",
          {
            commonErrors: [
              "Saying one source is always enough.",
              "Ignoring source bias or perspective.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l32-c1-q4",
          "challenge",
          6,
          "Read the extract about a school museum and answer the questions.",
          [
            [
              "context",
              "Source analysis",
              "Each source gives different evidence about school life.",
            ],
            [
              "skill",
              "Historical thinking",
              "Identify what each source reveals and what it cannot show.",
            ],
          ],
          [
            ["a", "What does the photo suggest about uniforms?", 1, "M"],
            ["a", "Answer: uniforms looked different in the past.", 1, "A"],
            ["b", "What does the letter reveal about timekeeping?", 1, "M"],
            [
              "b",
              "Answer: the village lacked clocks, so school started early.",
              1,
              "R",
            ],
            [
              "c",
              "Explain one thing the diary adds that the photo cannot show.",
              1,
              "M",
            ],
            [
              "c",
              "It reveals students' work or daily responsibilities beyond appearance.",
              1,
              "A",
            ],
          ],
          "(a) Uniforms were different. (b) No clocks meant early start. (c) Diary shows work/responsibilities.",
          {
            extract: {
              title: "A school museum display",
              author: "Written for Akademik Space",
              text: "A photo shows children in old-fashioned uniforms. A letter from 1920 says school started early because the village had no clock. A teacher's diary mentions students helping with harvest.",
            },
            parts: [
              { label: "a", prompt: "What does the photo suggest?", marks: 2 },
              { label: "b", prompt: "What does the letter reveal?", marks: 2 },
              { label: "c", prompt: "What does the diary add?", marks: 2 },
            ],
            commonErrors: [
              "Treating photo as complete evidence.",
              "Ignoring the letter's explanation.",
            ],
          },
        ),
        mcqQ(
          "pypss-u3-l32-c1-q5",
          "foundation",
          "Which is a historical source?",
          [
            ["a", "A guess about the past"],
            ["b", "An old letter"],
            ["c", "A toy from the future"],
            ["d", "Today's homework"],
          ],
          "b",
          [
            [
              "definition",
              "Source",
              "A source is evidence from the past used to learn what happened.",
            ],
          ],
          [
            [
              "An old letter is evidence from the past; guesses and future items are not.",
              1,
              "B",
            ],
          ],
          "**(b)** An old letter",
          ["Confusing guesses or modern items with historical sources."],
        ),
        mcqQ(
          "pypss-u3-l32-c1-q6",
          "foundation",
          "Historical sources give clues about the past but:",
          [
            ["a", "Tell the whole story by themselves"],
            ["b", "None tells the whole story by itself"],
            ["c", "Are completely useless"],
            ["d", "Only adults can understand"],
          ],
          "b",
          [
            [
              "principle",
              "Evidence comparison",
              "Each source gives clues but is incomplete; historians compare many.",
            ],
          ],
          [
            [
              "One source alone cannot show everything, so historians compare several.",
              1,
              "B",
            ],
          ],
          "**(b)** None tells the whole story by itself",
          ["Thinking one source is enough."],
        ),
        mcqQ(
          "pypss-u3-l32-c1-q7",
          "core",
          "Why do historians ask 'Who made this source?'",
          [
            ["a", "To find faults in it"],
            ["b", "Because every source has a perspective and purpose"],
            ["c", "To punish the maker"],
            ["d", "For no reason"],
          ],
          "b",
          [
            [
              "principle",
              "Source perspective",
              "Every source was made by someone for a reason, shaping what it shows.",
            ],
          ],
          [
            [
              "Knowing who made a source helps us understand its viewpoint and limits.",
              1,
              "B",
            ],
          ],
          "**(b)** Because every source has a perspective and purpose",
          ["Ignoring that sources reflect their makers' viewpoints."],
        ),
        mcqQ(
          "pypss-u3-l32-c1-q8",
          "core",
          "A photograph of a celebration might not show:",
          [
            ["a", "Anything useful at all"],
            ["b", "The hard work before it happened"],
            ["c", "The celebration itself"],
            ["d", "The people there"],
          ],
          "b",
          [
            [
              "principle",
              "Source limits",
              "Sources show only part of the story; hidden work may be missing.",
            ],
          ],
          [
            [
              "A photo captures a moment but not the effort or events before it.",
              1,
              "B",
            ],
          ],
          "**(b)** The hard work before it happened",
          ["Thinking sources show everything."],
        ),
        openQ(
          "pypss-u3-l32-c1-q9",
          "foundation",
          2,
          "Name two types of historical sources.",
          [
            [
              "definition",
              "Sources",
              "Sources include objects, images, documents, buildings and oral stories.",
            ],
          ],
          [
            ["Name one source type, such as photographs or letters.", 1, "M"],
            [
              "Name a second type, such as tools, buildings or oral stories.",
              1,
              "A",
            ],
          ],
          "Examples: photos, letters, tools, clothing, buildings, diaries, recordings.",
          {
            commonErrors: [
              "Naming only one type.",
              "Listing modern media without historical connection.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l32-c1-q10",
          "core",
          3,
          "Explain why one source alone may not be enough to understand the past.",
          [
            [
              "principle",
              "Evidence comparison",
              "Each source has limits and bias; comparison gives a fuller picture.",
            ],
            [
              "context",
              "Example",
              "A photo shows an event, but letters may explain why it happened.",
            ],
          ],
          [
            ["One source may be incomplete or reflect one viewpoint.", 1, "M"],
            ["Different sources can confirm or challenge each other.", 1, "M"],
            [
              "Conclude that comparing sources makes conclusions more reliable.",
              1,
              "A",
            ],
          ],
          "One source may be biased or incomplete; comparing several gives a fuller, more reliable picture.",
          {
            commonErrors: [
              "Saying one source is always enough.",
              "Ignoring source bias or perspective.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l32-c1-q11",
          "core",
          3,
          "Describe what an old building can tell us about the past.",
          [
            [
              "context",
              "Buildings as sources",
              "Buildings are physical evidence of how people lived.",
            ],
            [
              "principle",
              "Historical evidence",
              "Sources give clues about daily life, materials and technology of their time.",
            ],
          ],
          [
            [
              "Name something a building reveals, such as materials or size.",
              1,
              "M",
            ],
            ["Explain what it suggests about people's lives then.", 1, "M"],
            ["Conclude that buildings are useful historical sources.", 1, "A"],
          ],
          "An old building might show what materials people used and how they lived, making it useful evidence.",
          {
            commonErrors: [
              "Saying buildings tell nothing.",
              "Ignoring that buildings are sources.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l32-c1-q12",
          "challenge",
          4,
          "A museum has a photo, a letter and a tool from the past. Answer the questions.",
          [
            [
              "context",
              "Source analysis",
              "Each source type gives different evidence about the past.",
            ],
            [
              "skill",
              "Historical thinking",
              "Identify what each source reveals and what it cannot show.",
            ],
          ],
          [
            ["a", "Name what the photo might show about the past.", 1, "M"],
            [
              "a",
              "Example: how people dressed or what an event looked like.",
              1,
              "A",
            ],
            [
              "b",
              "Explain why combining all three sources gives better understanding.",
              1,
              "M",
            ],
            [
              "b",
              "Each source adds different clues, so together they give a fuller picture.",
              1,
              "R",
            ],
          ],
          "(a) Appearance of people or events. (b) Different sources add different clues for a fuller picture.",
          {
            parts: [
              {
                label: "a",
                prompt: "Name what the photo might show.",
                marks: 2,
              },
              {
                label: "b",
                prompt: "Explain why combining sources helps.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Treating one source as complete.",
              "Not seeing how sources complement each other.",
            ],
          },
        ),
        {
          id: "pypss-u3-l32-c1-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Answer the counting questions about historical sources.",
          parts: [
            {
              label: "a",
              prompt:
                "A display has 3 photos and 2 letters. How many sources are shown?",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "A diary has entries for 6 days. How many entries does it have?",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 5 },
              { label: "b", answer: 6 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Source",
                statement:
                  "A source is evidence from the past used to learn what happened.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Add the sources: 3 photos plus 2 letters equals 5.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "One entry per day for 6 days equals 6 entries.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 5 (b) 6",
            commonErrors: [
              "Forgetting to add both source types.",
              "Counting days incorrectly.",
            ],
          },
        },
        mcqQ(
          "pypss-u3-l32-c1-q14",
          "challenge",
          "Why might a letter be a limited source about the past?",
          [
            ["a", "Letters are always completely true"],
            ["b", "It shows one person's view, not everyone's"],
            ["c", "Letters are never useful"],
            ["d", "Limited means lying"],
          ],
          "b",
          [
            [
              "principle",
              "Source perspective",
              "Every source reflects its maker's viewpoint and purpose.",
            ],
          ],
          [
            [
              "A letter shows one person's feelings, which may differ from others'.",
              1,
              "B",
            ],
          ],
          "**(b)** It shows one person's view, not everyone's",
          ["Thinking one source represents everyone."],
        ),
        openQ(
          "pypss-u3-l32-c1-q15",
          "challenge",
          4,
          "Your class interviews a grandparent about the past. Suggest two questions to ask and explain why each reveals useful evidence.",
          [
            [
              "context",
              "Oral history",
              "Personal stories are sources that reveal daily life and perspectives.",
            ],
            [
              "principle",
              "Historical evidence",
              "Questions that ask about details reveal richer evidence than general ones.",
            ],
          ],
          [
            [
              "a",
              "Suggest two specific questions, such as 'What games did you play?' or 'How did you travel to school?'",
              1,
              "M",
            ],
            [
              "a",
              "Give a second question about daily life or changes.",
              1,
              "A",
            ],
            [
              "b",
              "Explain why specific questions reveal more than 'What was it like?'.",
              1,
              "M",
            ],
            [
              "b",
              "Conclude that detailed answers give better historical evidence.",
              1,
              "A",
            ],
          ],
          "(a) Specific questions about games or travel. (b) Specific questions reveal details that general ones miss.",
          {
            parts: [
              {
                label: "a",
                prompt: "Suggest two interview questions.",
                marks: 2,
              },
              {
                label: "b",
                prompt: "Explain why specific questions help.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Vague questions with little detail.",
              "Not linking questions to evidence.",
            ],
          },
        ),
        mcqQ(
          "pypss-u3-l32-c1-q16",
          "core",
          "Which question should a historian ask about a source?",
          [
            ["a", "Is it pretty?"],
            ["b", "Who made it and why?"],
            ["c", "How much does it cost?"],
            ["d", "Can I keep it?"],
          ],
          "b",
          [
            [
              "principle",
              "Source analysis",
              "Historians ask who made a source, why, and what might be missing.",
            ],
          ],
          [
            [
              "Knowing the maker and purpose helps judge the source's reliability.",
              1,
              "B",
            ],
          ],
          "**(b)** Who made it and why?",
          ["Asking about appearance or value instead of perspective."],
        ),
      ],
    },
    {
      id: "pypss-u3-continuity-change",
      title: "Continuity and change",
      skill:
        "Identify what stays the same and what changes over time and explain causes of historical change.",
      lesson: {
        sections: [
          {
            heading: "Some things stay, some change",
            body: "**Continuity** means things continue, such as families caring for children or communities celebrating harvests. **Change** means things become different, such as new transport, schools or technology. Historians look for both to understand how society evolves.",
          },
          {
            heading: "Change has causes",
            body: "Changes happen for reasons: new inventions, wars, trade, climate, population growth or ideas. A change may seem sudden but often builds over time. Recognising causes helps us understand why the present is different from the past.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypss-u3-l32-c2-q1",
          "foundation",
          "Which is an example of continuity?",
          [
            ["a", "Inventing the telephone"],
            ["b", "Families caring for children across generations"],
            ["c", "Building a new road"],
            ["d", "A new fashion trend"],
          ],
          "b",
          [
            [
              "definition",
              "Continuity",
              "Continuity is something that remains the same over time.",
            ],
          ],
          [
            [
              "Family care continues across generations; inventions and trends are changes.",
              1,
              "B",
            ],
          ],
          "**(b)** Families caring for children across generations",
          ["Confusing change with continuity."],
        ),
        openQ(
          "pypss-u3-l32-c2-q2",
          "core",
          2,
          "Give one example of continuity and one example of change in your community.",
          [
            [
              "definition",
              "Continuity and change",
              "Continuity persists; change alters over time.",
            ],
          ],
          [
            [
              "Name a continuing practice such as a festival or family tradition.",
              1,
              "M",
            ],
            ["Name a change such as new technology or transport.", 1, "A"],
          ],
          "Example: harvest festival continues; mobile phones changed communication.",
          {
            commonErrors: [
              "Naming two changes or two continuities.",
              "Choosing examples outside the community.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l32-c2-q3",
          "challenge",
          3,
          "Explain how one invention can cause several changes in a community.",
          [
            [
              "principle",
              "Cause and effect",
              "One invention can affect work, transport, communication and daily life.",
            ],
            [
              "context",
              "Example",
              "The printing press spread ideas; the bicycle changed transport and health.",
            ],
          ],
          [
            ["An invention changes how people do tasks.", 1, "M"],
            [
              "It can create new jobs, faster travel or wider communication.",
              1,
              "M",
            ],
            ["Conclude that inventions ripple through society.", 1, "A"],
          ],
          "One invention can transform work, transport and communication, creating many linked changes.",
          {
            commonErrors: [
              "Naming an invention without effects.",
              "Listing changes without linking to cause.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l32-c2-q4",
          "challenge",
          6,
          "Compare school life 100 years ago with today.",
          [
            [
              "context",
              "Historical comparison",
              "School life shows both continuity and change.",
            ],
            [
              "principle",
              "Continuity and change",
              "Some practices remain while technology and expectations evolve.",
            ],
          ],
          [
            ["a", "Name two things that may have stayed the same.", 1, "M"],
            ["a", "Examples: learning, teachers, friendship, rules.", 1, "A"],
            ["b", "Name two things that may have changed.", 1, "M"],
            [
              "b",
              "Examples: technology, uniforms, subjects, transport to school.",
              1,
              "R",
            ],
            ["c", "Explain why some changes happened.", 1, "M"],
            [
              "c",
              "Examples: new inventions, ideas about learning or social needs.",
              1,
              "A",
            ],
          ],
          "(a) Learning, teachers, friendship. (b) Technology, uniforms, transport. (c) Inventions and changing needs caused changes.",
          {
            parts: [
              { label: "a", prompt: "Name two continuities.", marks: 2 },
              { label: "b", prompt: "Name two changes.", marks: 2 },
              { label: "c", prompt: "Explain causes of change.", marks: 2 },
            ],
            commonErrors: [
              "Ignoring continuity.",
              "Listing changes without causes.",
            ],
          },
        ),
        mcqQ(
          "pypss-u3-l32-c2-q5",
          "foundation",
          "Continuity means:",
          [
            ["a", "Something that changes"],
            ["b", "Something that stays the same over time"],
            ["c", "A new invention"],
            ["d", "A broken thing"],
          ],
          "b",
          [
            [
              "definition",
              "Continuity",
              "Continuity is something that remains the same over time.",
            ],
          ],
          [
            [
              "Continuity describes things that continue, like family care or festivals.",
              1,
              "B",
            ],
          ],
          "**(b)** Something that stays the same over time",
          ["Confusing continuity with change."],
        ),
        mcqQ(
          "pypss-u3-l32-c2-q6",
          "foundation",
          "Which is an example of change?",
          [
            ["a", "Families caring for children"],
            ["b", "A new invention like the telephone"],
            ["c", "A yearly festival"],
            ["d", "A family tradition"],
          ],
          "b",
          [
            [
              "definition",
              "Change",
              "Change is something that becomes different over time.",
            ],
          ],
          [
            [
              "New inventions are changes; care and traditions are continuities.",
              1,
              "B",
            ],
          ],
          "**(b)** A new invention like the telephone",
          ["Confusing continuity with change."],
        ),
        mcqQ(
          "pypss-u3-l32-c2-q7",
          "core",
          "Why do historians look for both continuity and change?",
          [
            ["a", "They do not look for both"],
            ["b", "To understand how society evolves over time"],
            ["c", "Only change matters"],
            ["d", "Only continuity matters"],
          ],
          "b",
          [
            [
              "principle",
              "Continuity and change",
              "Historians look for both to understand how society evolves.",
            ],
          ],
          [
            [
              "Seeing what stays and what changes reveals how society develops.",
              1,
              "B",
            ],
          ],
          "**(b)** To understand how society evolves over time",
          ["Thinking only one is important."],
        ),
        mcqQ(
          "pypss-u3-l32-c2-q8",
          "core",
          "What might cause historical change?",
          [
            ["a", "Nothing ever causes change"],
            ["b", "New inventions, ideas, trade or climate"],
            ["c", "Only wars"],
            ["d", "Only luck"],
          ],
          "b",
          [
            [
              "principle",
              "Causes of change",
              "Changes happen for reasons like inventions, trade, climate or ideas.",
            ],
          ],
          [["Many factors can cause change, not just conflict.", 1, "B"]],
          "**(b)** New inventions, ideas, trade or climate",
          ["Thinking change has no causes or only one cause."],
        ),
        openQ(
          "pypss-u3-l32-c2-q9",
          "foundation",
          2,
          "Name one continuity and one change in your community.",
          [
            [
              "definition",
              "Continuity and change",
              "Continuity persists; change alters over time.",
            ],
          ],
          [
            [
              "Name a continuing practice, such as a festival or family tradition.",
              1,
              "M",
            ],
            ["Name a change, such as new technology or transport.", 1, "A"],
          ],
          "Example: harvest festival continues; mobile phones changed communication.",
          {
            commonErrors: [
              "Naming two changes or two continuities.",
              "Choosing examples outside the community.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l32-c2-q10",
          "core",
          3,
          "Explain how one invention can cause several changes in a community.",
          [
            [
              "principle",
              "Cause and effect",
              "One invention can affect work, transport, communication and daily life.",
            ],
            [
              "context",
              "Example",
              "The printing press spread ideas; the bicycle changed transport and health.",
            ],
          ],
          [
            ["An invention changes how people do tasks.", 1, "M"],
            [
              "It can create new jobs, faster travel or wider communication.",
              1,
              "M",
            ],
            ["Conclude that inventions ripple through society.", 1, "A"],
          ],
          "One invention can transform work, transport and communication, creating many linked changes.",
          {
            commonErrors: [
              "Naming an invention without effects.",
              "Listing changes without linking to the cause.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l32-c2-q11",
          "core",
          3,
          "Describe a change in your lifetime and explain what caused it.",
          [
            [
              "context",
              "Personal change",
              "Daily life changes as technology and needs evolve.",
            ],
            [
              "principle",
              "Causes of change",
              "Changes happen for reasons like new inventions or needs.",
            ],
          ],
          [
            ["Name a real change, such as phones or transport.", 1, "M"],
            ["Explain what caused it, such as new inventions.", 1, "M"],
            [
              "Conclude that understanding causes helps us understand change.",
              1,
              "A",
            ],
          ],
          "For example, phones changed because of new technology, making communication faster.",
          {
            commonErrors: [
              "Describing change without a cause.",
              "Ignoring why the change happened.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l32-c2-q12",
          "challenge",
          4,
          "Compare how children played 50 years ago with today. Answer the questions.",
          [
            [
              "context",
              "Historical comparison",
              "Play shows both continuity and change over time.",
            ],
            [
              "principle",
              "Continuity and change",
              "Some activities remain while technology and toys evolve.",
            ],
          ],
          [
            ["a", "Name two things about play that stayed the same.", 1, "M"],
            [
              "a",
              "Examples: playing with friends, imagination, outdoor games.",
              1,
              "A",
            ],
            ["b", "Name two things that changed and explain why.", 1, "M"],
            [
              "b",
              "Examples: new toys or screens; caused by new inventions and technology.",
              1,
              "R",
            ],
          ],
          "(a) Playing with friends, imagination. (b) New toys/screens; caused by technology.",
          {
            parts: [
              {
                label: "a",
                prompt: "Name two continuities in play.",
                marks: 2,
              },
              {
                label: "b",
                prompt: "Name two changes and their causes.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Ignoring continuity.",
              "Listing changes without causes.",
            ],
          },
        ),
        {
          id: "pypss-u3-l32-c2-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Answer the counting questions about continuity and change.",
          parts: [
            {
              label: "a",
              prompt:
                "A timeline shows 4 events in the past and 2 in the future. How many events total?",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "A tradition has been repeated for 3 generations. How many generations is that?",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 6 },
              { label: "b", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Continuity",
                statement:
                  "Continuity is something that remains the same over time.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Add the events: 4 past plus 2 future equals 6.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "The tradition spans 3 generations.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 6 (b) 3",
            commonErrors: [
              "Forgetting to add past and future events.",
              "Miscounting generations.",
            ],
          },
        },
        mcqQ(
          "pypss-u3-l32-c2-q14",
          "challenge",
          "Why might a change seem sudden but actually build over time?",
          [
            ["a", "Changes are always instant"],
            ["b", "It often develops gradually before becoming noticeable"],
            ["c", "Changes never build gradually"],
            ["d", "Time does not exist"],
          ],
          "b",
          [
            [
              "principle",
              "Change over time",
              "Changes often build gradually before becoming obvious.",
            ],
          ],
          [
            [
              "Small gradual changes can combine into a sudden-looking result.",
              1,
              "B",
            ],
          ],
          "**(b)** It often develops gradually before becoming noticeable",
          ["Thinking all change is instant."],
        ),
        openQ(
          "pypss-u3-l32-c2-q15",
          "challenge",
          4,
          "Your town's market has changed over 50 years. Describe two continuities and two changes, and explain one cause of change.",
          [
            [
              "context",
              "Market change",
              "Markets show both lasting features and evolving ones.",
            ],
            [
              "principle",
              "Continuity and change",
              "Some features persist while others change for reasons like technology or needs.",
            ],
          ],
          [
            [
              "a",
              "Name two continuities, such as selling food or meeting neighbours.",
              1,
              "M",
            ],
            [
              "a",
              "Name two changes, such as new goods or payment methods.",
              1,
              "A",
            ],
            [
              "b",
              "Explain one cause of change, such as new inventions or needs.",
              1,
              "M",
            ],
            [
              "b",
              "Conclude that markets evolve while keeping some traditions.",
              1,
              "A",
            ],
          ],
          "(a) Food selling and neighbour meetings continue; goods and payments changed. (b) Technology and needs caused change.",
          {
            parts: [
              {
                label: "a",
                prompt: "Name two continuities and two changes.",
                marks: 2,
              },
              { label: "b", prompt: "Explain one cause of change.", marks: 2 },
            ],
            commonErrors: [
              "Naming only changes or only continuities.",
              "Not explaining causes.",
            ],
          },
        ),
        mcqQ(
          "pypss-u3-l32-c2-q16",
          "core",
          "Which pair shows both continuity AND change?",
          [
            ["a", "A new phone (change) and family care (continuity)"],
            ["b", "Only changes"],
            ["c", "Only continuities"],
            ["d", "Random unrelated items"],
          ],
          "a",
          [
            [
              "definition",
              "Continuity and change",
              "Continuity stays the same; change becomes different.",
            ],
          ],
          [
            [
              "A new phone is change; family care is continuity, so the pair shows both.",
              1,
              "B",
            ],
          ],
          "**(a)** A new phone (change) and family care (continuity)",
          ["Picking items that are both change or both continuity."],
        ),
      ],
    },
  ],
};

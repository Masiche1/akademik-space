import type { Lesson } from "../../../types.ts";

export const lesson63: Lesson = {
  id: "cile-u6-lesson-6-3",
  code: "6-3",
  title: "Persuasive letters and speeches",
  goal: "I CAN write persuasive letters and speeches appropriate to their audience and purpose.",
  standards: ["0861 Writing: transactional persuasion"],
  vocabulary: [
    {
      term: "Letter to the editor",
      definition:
        "A letter published in a newspaper expressing opinion on a current issue.",
    },
    {
      term: "Speech",
      definition:
        "A spoken address designed to inform, persuade or inspire an audience.",
    },
    {
      term: "Salutation",
      definition: "The formal greeting opening a letter ('Dear Sir/Madam').",
    },
    {
      term: "Sign-off",
      definition: "The closing of a formal letter ('Yours faithfully').",
    },
    {
      term: "Audience awareness",
      definition:
        "Adjusting language, tone and content to suit the listener or reader.",
    },
    {
      term: "Rhetorical devices",
      definition:
        "Techniques used in speeches — repetition, rhetorical questions, triads.",
    },
  ],
  concepts: [
    {
      id: "cile-u6-persuasive-letters",
      title: "Persuasive letters",
      skill:
        "Write formal persuasive letters with correct structure, tone and evidence.",
      lesson: {
        sections: [
          {
            heading: "Letter conventions",
            body: "- **Sender's address and date**: top right.\n- **Recipient's address**: below, left.\n- **Salutation**: 'Dear Sir/Madam' (unknown) or 'Dear Ms Khan' (known).\n- **Body**: purpose in first paragraph; reasons and evidence; counter-argument; request.\n- **Sign-off**: 'Yours faithfully' (unknown) / 'Yours sincerely' (known); name.",
          },
          {
            heading: "Persuasive letter content",
            body: "- **Purpose clear**: state what you want in the first paragraph.\n- **Reasons + evidence**: support with facts, not just feelings.\n- **Tone**: formal, respectful, firm — not aggressive.\n- **Request specific**: 'I request that...' not 'do something about it'.",
          },
        ],
        keyFormulas: [
          {
            name: "Letter structure",
            statement:
              "Addresses + date → salutation → purpose → reasons/evidence → request → sign-off.",
          },
        ],
        workedExample: {
          problem: "Letter to the council about potholes.",
          solution:
            "'Dear Councillor, I am writing to request repairs to the potholes on Mill Road. Three have caused damage to vehicles this month. I request that the road be resurfaced within two weeks. Yours sincerely, [Name]' — clear purpose, evidence, specific request.",
        },
      },
      questions: [
        {
          id: "cile-u6-letter-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the correct sign-off for a letter to an unknown recipient?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Yours sincerely" },
              { id: "b", text: "Yours faithfully" },
              { id: "c", text: "Love" },
              { id: "d", text: "Best wishes" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Letter conventions",
                statement:
                  "'Yours faithfully' for unknown recipients; 'Yours sincerely' for known.",
              },
            ],
            steps: [
              {
                reasoning: "Unknown recipient → 'Yours faithfully'.",
                working: "\\text{'faithfully'}",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Yours faithfully",
            commonErrors: [
              "Choosing (a) — 'Yours sincerely' is for named recipients.",
            ],
          },
        },
        {
          id: "cile-u6-letter-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why should the purpose of a persuasive letter appear in the first paragraph?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Purpose-first",
                statement:
                  "Busy readers need to know immediately what is being requested.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Recipients are busy — they need to know the request immediately.",
                working: "\\text{immediate}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Delaying the purpose risks losing the reader before they reach it.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "The purpose must appear early because busy recipients need to know immediately what is being requested — delaying it risks losing their attention before they reach the point.",
            commonErrors: [
              "Saying 'it is polite' — the reason is reader attention and clarity.",
            ],
          },
        },
        {
          id: "cile-u6-letter-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Rewrite this informal complaint as a formal persuasive letter opening: 'Hey, the park is rubbish and someone should fix it.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Formal register",
                statement:
                  "Persuasive letters need formal, respectful language.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Problem: 'rubbish' is informal and vague; 'someone should' is weak.",
                working: "\\text{informal}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: state purpose clearly — 'I am writing to request repairs to the park.'",
                working: "\\text{purpose}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Add specific evidence — 'broken swings, overgrown paths'.",
                working: "\\text{evidence}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Formal register maintained throughout.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'Dear Councillor, I am writing to request repairs to the local park. The swings are broken and the paths are overgrown, making the space unsafe for children. I would appreciate your attention to this matter. Yours faithfully, [Name]'",
            commonErrors: [
              "Keeping informal tone ('rubbish', 'hey') — formal letters need formal register.",
            ],
          },
        },
        {
          id: "cile-u6-letter-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are writing a formal letter to a person in authority about an issue affecting your community.",
          parts: [
            {
              label: "a",
              prompt: "Write the opening including addresses and salutation.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "State your purpose and two reasons in the first paragraph.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "Provide one piece of evidence supporting your case.",
              marks: 2,
            },
            {
              label: "d",
              prompt: "Write a specific request and sign-off.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Letter conventions",
                statement:
                  "Correct format, formal register, clear purpose, evidence, specific request.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Addresses, date, salutation correct.",
                working: "\\text{format}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Formal and complete.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Purpose stated clearly in first paragraph.",
                working: "\\text{purpose}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Two relevant reasons given.",
                working: "\\text{reasons}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Clear and persuasive.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Credible evidence provided.",
                working: "\\text{evidence}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Evidence supports the case.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Specific request stated.",
                working: "\\text{request}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Correct sign-off and name.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) correct format (b) purpose + reasons (c) evidence (d) specific request + sign-off",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct format.",
                part: "a",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Errors.",
                part: "a",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Clear purpose + reasons.",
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
                descriptor: "Credible evidence.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Missing.",
                part: "c",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Specific request + sign-off.",
                part: "d",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "d" },
            ],
            commonErrors: [
              "In (d) vague request ('please do something') — must be specific.",
            ],
          },
        },
        {
          id: "cile-u6-letter-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the correct salutation for a letter to a named recipient, e.g. Ms Khan?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To whom it may concern" },
              { id: "b", text: "Hey there" },
              { id: "c", text: "Dear Sir/Madam" },
              { id: "d", text: "Dear Ms Khan" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Salutation",
                statement:
                  "Known recipients get their name; unknown get 'Dear Sir/Madam'.",
              },
            ],
            steps: [
              {
                reasoning: "A named recipient takes 'Dear' + name/title.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Dear Ms Khan",
            commonErrors: [
              "Choosing (a) — 'Sir/Madam' is for unknown recipients.",
            ],
          },
        },
        {
          id: "cile-u6-letter-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why should a persuasive letter state its purpose in the first paragraph?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Purpose-first",
                statement:
                  "Busy readers decide whether to continue based on the opening.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The reader immediately knows what is being requested.",
                working: "\\text{clarity}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "It frames the reasons and evidence that follow — context before detail.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Stating purpose first tells the reader exactly what is requested, respects their time, and frames the reasons and evidence that follow.",
            commonErrors: [
              "Saying it 'sounds polite' — the function is clarity and reader orientation.",
            ],
          },
        },
        {
          id: "cile-u6-letter-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A formal letter layout contains: sender's address, date, recipient's address, salutation, body and sign-off. How many layout elements does it have?",
          response: {
            type: "numeric",
            parts: [{ label: "Elements", answer: 6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Letter layout",
                statement:
                  "Formal letters follow a fixed sequence of elements.",
              },
            ],
            steps: [
              {
                reasoning: "Count the named elements: 6.",
                working: "6",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "6",
            commonErrors: [
              "Counting the name under the sign-off separately — the sign-off element includes it.",
            ],
          },
        },
        {
          id: "cile-u6-letter-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which feature marks formal letter register?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Emojis and exclamation marks" },
              { id: "b", text: "Complete sentences with precise vocabulary" },
              { id: "c", text: "Contractions like 'don't'" },
              { id: "d", text: "Slang such as 'rubbish'" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Formal register",
                statement:
                  "Formal letters use complete sentences, precise vocabulary, no slang.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Complete formal sentences distinguish letter register from informal notes.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Complete sentences with precise vocabulary",
            commonErrors: [
              "Choosing (a) — contractions signal informal register.",
            ],
          },
        },
        {
          id: "cile-u6-letter-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Improve this vague request from a letter to the council: 'Please do something about the potholes on Mill Road.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Specific request",
                statement:
                  "Requests must name the action, location and timeframe.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Name the specific action: 'resurface' or 'repair' the road.",
                working: "\\text{action}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Keep the location: 'Mill Road'.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Add timeframe or urgency: 'within two weeks' or 'before winter'.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Use formal request phrasing: 'I request that...'.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'I request that the potholes on Mill Road be resurfaced within the next two weeks.' — specific action, location, timeframe, formal phrasing.",
            commonErrors: [
              "Adding emotion ('it's terrible!') without specifying what action is wanted.",
            ],
          },
        },
        {
          id: "cile-u6-letter-q10",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A persuasive letter body has 5 paragraphs: purpose, reason 1, reason 2 + evidence, counter-argument + refutation, request. How many paragraphs does the body contain?",
          response: {
            type: "numeric",
            parts: [{ label: "Paragraphs", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Letter body",
                statement: "Count each labelled paragraph.",
              },
            ],
            steps: [
              {
                reasoning: "Five labelled paragraphs = 5.",
                working: "5",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "5",
            commonErrors: [
              "Counting reasons and evidence separately when they share a paragraph.",
            ],
          },
        },
        {
          id: "cile-u6-letter-q11",
          difficulty: "core",
          totalMarks: 1,
          stem: "When is 'Yours sincerely' the correct sign-off?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "When the recipient is named" },
              { id: "b", text: "When the recipient is unknown" },
              { id: "c", text: "Always" },
              { id: "d", text: "In informal letters" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Sign-off rule",
                statement:
                  "'Yours sincerely' for named recipients; 'Yours faithfully' for unknown.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Named recipient → 'Yours sincerely'; 'Yours faithfully' pairs with 'Dear Sir/Madam'.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** When the recipient is named",
            commonErrors: [
              "Reversing the rule — 'faithfully' goes with unknown recipients.",
            ],
          },
        },
        {
          id: "cile-u6-letter-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain what 'formal but firm' tone means in a persuasive letter.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Formal-firm tone",
                statement:
                  "Polite, precise language that still presses the request clearly.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Formal: complete sentences, no slang, respectful phrasing.",
                working: "\\text{formal}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Firm: the request is direct and unambiguous — not hedged into weakness.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Balance: polite language, clear demand — aggression is not firmness.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Formal-firm means polite, precise, respectful phrasing that nonetheless states the request directly — 'I request that...' rather than aggressive demands or timid hints.",
            commonErrors: [
              "Confusing firm with rude — formal letters never use threats or sarcasm.",
            ],
          },
        },
        {
          id: "cile-u6-letter-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A persuasive letter must contain 3 essentials: a clear purpose, supporting evidence and a specific request. How many essentials does it need?",
          response: {
            type: "numeric",
            parts: [{ label: "Essentials", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Persuasive letter essentials",
                statement:
                  "Purpose + evidence + specific request form the minimum.",
              },
            ],
            steps: [
              {
                reasoning: "Three essentials listed.",
                working: "3",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "3",
            commonErrors: [
              "Answering 5 — counting layout elements instead of persuasive essentials.",
            ],
          },
        },
        {
          id: "cile-u6-letter-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which sentence is too aggressive for a formal persuasive letter?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "I request that the matter be reviewed." },
              { id: "b", text: "Fix this now or else." },
              { id: "c", text: "I would appreciate your urgent attention." },
              { id: "d", text: "I look forward to your response." },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Formal tone",
                statement: "Formal letters are firm but never threatening.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Or else' is a threat — inappropriate in formal correspondence.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Fix this now or else.",
            commonErrors: [
              "Choosing (b) — 'urgent attention' is firm but polite.",
            ],
          },
        },
        {
          id: "cile-u6-letter-q15",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "Rewrite this informal complaint as the opening of a formal letter: 'Hey, the library computers are always broken and it's doing my head in. Can you sort it?'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Formal rewrite",
                statement:
                  "Replace casual language with polite, complete, purpose-led phrasing.",
              },
            ],
            steps: [
              {
                reasoning: "Salutation: 'Dear Librarian' or 'Dear Sir/Madam'.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "State purpose formally: 'I am writing to report that the library computers are frequently out of service.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Remove slang ('doing my head in' → 'disrupting my studies').",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Make the request polite and specific: 'I would appreciate it if they could be repaired.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result is formal, clear and respectful.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'Dear Librarian, I am writing to report that several library computers are frequently out of service, which is disrupting my studies. I would appreciate it if they could be repaired at your earliest convenience. Yours sincerely, [Name]'",
            commonErrors: [
              "Keeping the complaint tone — formal letters report problems, not vent them.",
            ],
          },
        },
        {
          id: "cile-u6-letter-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are writing a formal persuasive letter on an issue of your choice (e.g. to the council about potholes, to the school about facilities).",
          parts: [
            {
              label: "a",
              prompt:
                "Write the full letter layout: addresses, date, salutation.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Write the opening paragraph stating your purpose clearly.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Give two reasons supported by evidence.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Write a specific request and the correct sign-off, and explain your tone choices.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Persuasive letter",
                statement:
                  "Correct layout → clear purpose → evidence → specific request → formal sign-off.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "All layout elements present and correctly placed.",
                working: "\\text{layout}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Salutation matches known/unknown recipient.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Purpose stated in first paragraph.",
                working: "\\text{purpose}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Purpose is clear and specific.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Two reasons each with evidence.",
                working: "\\text{reasons+evidence}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Evidence is factual and credible.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Request is specific — action, target, timeframe.",
                working: "\\text{request}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Sign-off matches recipient type.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Tone choices explained accurately.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) correct full layout (b) clear purpose opening (c) two evidenced reasons (d) specific request + matched sign-off + tone explained",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Correct layout and salutation.",
                part: "a",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Missing or wrong elements.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Clear specific purpose.",
                part: "b",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "b" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Evidenced reasons.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Unsupported.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor:
                  "Specific request + correct sign-off + tone explained.",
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
              "In (d) ending with an informal sign-off or a vague request.",
            ],
          },
        },
      ],
    },
    {
      id: "cile-u6-speeches",
      title: "Speeches and oral presentation",
      skill:
        "Write and deliver speeches using rhetorical devices, structure and audience awareness.",
      lesson: {
        sections: [
          {
            heading: "Speech structure",
            body: "- **Opening**: hook — greeting, attention-grabber, credibility.\n- **Body**: main points in logical order — usually three.\n- **Conclusion**: summary, call to action, memorable ending.",
          },
          {
            heading: "Speech techniques",
            body: "- **Repetition**: 'We will not rest... we will not retreat...' — builds momentum.\n- **Rhetorical questions**: involve the audience.\n- **Rule of three**: 'of the people, by the people, for the people'.\n- **Direct address**: 'You' — makes it personal.\n- **Pauses and emphasis**: written cues — '[pause]', 'slowly'.",
          },
          {
            heading: "Delivery",
            body: "- **Eye contact**: engage the audience.\n- **Pace**: not too fast — let points land.\n- **Voice**: vary volume and tone for emphasis.\n- **Body language**: open posture, purposeful gestures.",
          },
        ],
        keyFormulas: [
          {
            name: "Speech craft",
            statement:
              "Hook → three main points → call to action → memorable ending. Use repetition, rhetorical questions, direct address.",
          },
        ],
        workedExample: {
          problem: "Opening for a speech about school lunches.",
          solution:
            "'Good morning. How many of you have skipped lunch because the queue was too long? [pause] Today I want to talk about why that should never happen again.' — hook (question), pause, clear purpose.",
        },
      },
      questions: [
        {
          id: "cile-u6-speech-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the recommended number of main points in a short speech?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Three" },
              { id: "b", text: "Ten" },
              { id: "c", text: "One" },
              { id: "d", text: "As many as possible" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Rule of three",
                statement: "Three main points is memorable and manageable.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Three points balances completeness and memorability.",
                working: "\\text{three}",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Three",
            commonErrors: ["Choosing (d) — more points dilute focus."],
          },
        },
        {
          id: "cile-u6-speech-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain the effect of repetition in a speech.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Repetition",
                statement:
                  "Repeating phrases builds rhythm, emphasis and memorability.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Repetition creates rhythm and makes key phrases memorable.",
                working: "\\text{rhythm}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "It builds emotional momentum — each repetition intensifies the point.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Repetition builds rhythm and memorability — each repeated phrase intensifies emphasis and creates emotional momentum for the audience.",
            commonErrors: [
              "Saying 'it fills time' — repetition is for emphasis, not padding.",
            ],
          },
        },
        {
          id: "cile-u6-speech-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student writes a speech that reads like an essay — long paragraphs, no direct address, no rhetorical devices. Rewrite the approach for the spoken medium.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Speech vs essay",
                statement:
                  "Speeches need shorter sentences, direct address, rhetorical devices and pauses.",
              },
            ],
            steps: [
              {
                reasoning: "Problem: essay style — too dense for listening.",
                working: "\\text{too dense}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: shorter sentences, direct address ('you'), rhetorical questions.",
                working: "\\text{'you'/questions}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Add pauses and emphasis cues — '[pause]', repetition.",
                working: "\\text{pauses}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result: engaging, memorable, audible.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Rewrite with shorter sentences, direct address ('you'), rhetorical questions, repetition for emphasis, and pause cues — speeches are heard, not read, so they need rhythm and engagement.",
            commonErrors: [
              "Just shortening sentences without adding rhetorical devices or audience engagement.",
            ],
          },
        },
        {
          id: "cile-u6-speech-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are writing a short speech (2-3 minutes) on a topic of your choice.",
          parts: [
            {
              label: "a",
              prompt: "Write an opening hook (1-2 sentences).",
              marks: 2,
            },
            { label: "b", prompt: "State your three main points.", marks: 2 },
            {
              label: "c",
              prompt:
                "Write one sentence using a rhetorical device and explain it.",
              marks: 2,
            },
            { label: "d", prompt: "Write a call-to-action ending.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Speech craft",
                statement: "Hook → three points → device → CTA.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Hook is engaging and relevant.",
                working: "\\text{hook}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Creates immediate interest.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Three clear main points.",
                working: "\\text{points}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Points are distinct and logical.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Rhetorical device used correctly.",
                working: "\\text{device}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Effect explained.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Call to action is clear and urgent.",
                working: "\\text{CTA}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Ending is memorable and motivating.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Speech concludes powerfully.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) engaging hook (b) three clear points (c) rhetorical device + explanation (d) powerful CTA",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Strong hook.",
                part: "a",
              },
              { level: "Level 1", marks: "0", descriptor: "Weak.", part: "a" },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Three clear points.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Unclear.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Device + explanation.",
                part: "c",
              },
              { level: "Level 1", marks: "0", descriptor: "Vague.", part: "c" },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Powerful CTA.",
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
              "In (d) ending with 'thank you' — speeches need a call to action or memorable final image.",
            ],
          },
        },
        {
          id: "cile-u6-speech-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the purpose of a 'hook' in a speech opening?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To thank the audience" },
              { id: "b", text: "To capture attention immediately" },
              { id: "c", text: "To apologise for speaking" },
              { id: "d", text: "To list all main points" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Hook",
                statement:
                  "An opening device that grabs attention — question, statistic, story.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The hook earns the audience's attention for the body.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** To capture attention immediately",
            commonErrors: [
              "Choosing (a) — pleasantries do not function as hooks.",
            ],
          },
        },
        {
          id: "cile-u6-speech-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why do speeches usually have about three main points?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Rule of three (structure)",
                statement:
                  "Three points balance completeness and memorability for listeners.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Listeners remember three points — more dilutes focus.",
                working: "\\text{memory}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Three is enough to develop the argument without overwhelming.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Three main points balance coverage and memorability — listeners retain three ideas easily; more points dilute focus and fewer cannot sustain an argument.",
            commonErrors: [
              "Saying it's 'a rule' — it is a guideline serving audience cognition.",
            ],
          },
        },
        {
          id: "cile-u6-speech-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A speech follows the standard structure: opening, 3 main points, conclusion. How many structural sections does it have?",
          response: {
            type: "numeric",
            parts: [{ label: "Sections", answer: 5 }],
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Speech structure",
                statement:
                  "Opening + main points + conclusion; count each main point separately.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Opening(1) + 3 points + conclusion(1) = 5 sections.",
                working: "1+3+1=5",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "5",
            commonErrors: [
              "Answering 3 — forgetting the opening and conclusion sections.",
            ],
          },
        },
        {
          id: "cile-u6-speech-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "What effect does repetition create in a speech?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It confuses the audience" },
              { id: "b", text: "It fills time" },
              { id: "c", text: "It builds momentum and emphasis" },
              { id: "d", text: "It replaces evidence" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Repetition",
                statement:
                  "Repeated phrases create rhythm, urgency and memorability.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Repetition drills a key idea into memory — emphasis through rhythm.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** It builds momentum and emphasis",
            commonErrors: [
              "Calling it padding — repetition is a deliberate rhetorical device.",
            ],
          },
        },
        {
          id: "cile-u6-speech-q9",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Improve this weak speech opening: 'Hello everyone. Today I will talk about homework.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Speech opening",
                statement:
                  "Hook + pause + clear purpose replaces flat greetings.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Add a hook — question, statistic or striking statement.",
                working: "\\text{hook}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Address the audience directly ('you').",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "State purpose with stakes: why this matters to them.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result earns attention and frames the speech.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "e.g. 'How many of you finished homework at midnight this week? [pause] Tonight I want to explain why that should never be normal.' — hook, pause, audience address, purpose with stakes.",
            commonErrors: [
              "Adding more greeting words instead of a genuine attention-grabber.",
            ],
          },
        },
        {
          id: "cile-u6-speech-q10",
          difficulty: "core",
          totalMarks: 1,
          stem: "A speech uses 2 rhetorical questions, 1 rule-of-three and 3 direct addresses. How many rhetorical device instances does it contain?",
          response: {
            type: "numeric",
            parts: [{ label: "Device instances", answer: 6 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Device counting",
                statement: "Count each instance of each named technique.",
              },
            ],
            steps: [
              {
                reasoning: "2 + 1 + 3 = 6 instances.",
                working: "2+1+3=6",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "6",
            commonErrors: ["Answering 3 — counting types, not instances."],
          },
        },
        {
          id: "cile-u6-speech-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does 'direct address' in a speech do?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It replaces the conclusion" },
              { id: "b", text: "It lists the speaker's credentials" },
              {
                id: "c",
                text: "It makes the message personal by speaking to 'you'",
              },
              { id: "d", text: "It slows the speech down" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Direct address",
                statement:
                  "'You/your' makes the audience feel the message is meant for them.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Second-person address creates immediacy and personal relevance.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(c)** It makes the message personal by speaking to 'you'",
            commonErrors: [
              "Thinking 'you' is just grammar — it is a deliberate engagement device.",
            ],
          },
        },
        {
          id: "cile-u6-speech-q12",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain why speakers write delivery cues such as '[pause]' and 'slowly' into their scripts.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Delivery cues",
                statement:
                  "Written cues remind the speaker of pace, pauses and emphasis during delivery.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Speakers forget pacing when nervous — cues act as reminders.",
                working: "\\text{reminder}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Pauses let key points land; 'slowly' protects against rushing.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Effect: deliberate delivery sounds confident and keeps the audience engaged.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Delivery cues are written reminders of performance choices — pauses let points land, 'slowly' prevents rushing, and emphasis marks key words — producing deliberate, confident delivery.",
            commonErrors: [
              "Saying cues are 'for the audience' — they guide the SPEAKER's performance.",
            ],
          },
        },
        {
          id: "cile-u6-speech-q13",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "A speaker delivers at about 130 words per minute. How many words should a 6-minute speech contain?",
          response: {
            type: "numeric",
            parts: [{ label: "Words", answer: 780 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Speech length",
                statement: "Word count = speaking rate × minutes.",
              },
            ],
            steps: [
              {
                reasoning: "130 × 6 = 780 words.",
                working: "130 × 6 = 780",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer: "780",
            commonErrors: [
              "Multiplying by 60 or dividing — rate is per MINUTE, duration is 6 minutes.",
            ],
          },
        },
        {
          id: "cile-u6-speech-q14",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is the strongest way to end a persuasive speech?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "'So yeah, that's it.'" },
              { id: "b", text: "'I forgot my last point.'" },
              { id: "c", text: "'Join me — sign the petition today.'" },
              { id: "d", text: "'Thank you for listening.'" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Speech ending",
                statement:
                  "End with a call to action or memorable final image.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(c) gives a direct call to action — the persuasive function of a conclusion.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** 'Join me — sign the petition today.'",
            commonErrors: [
              "Choosing (a) — politeness is not persuasion; the ending must act.",
            ],
          },
        },
        {
          id: "cile-u6-speech-q15",
          difficulty: "challenge",
          totalMarks: 5,
          stem: "Evaluate this speech body: 'Homework is bad. Students are tired. We should ban it. Also, teachers like homework.' Identify two weaknesses and fix one.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Speech evaluation",
                statement:
                  "Weaknesses: vague claims, no evidence, contradiction; fixes: specifics, proof, coherence.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Weakness 1: 'bad' is vague — bad how? And 'students are tired' is anecdotal, not evidence.",
                working: "\\text{vague+anecdote}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Weakness 2: 'teachers like homework' contradicts the ban argument — incoherent.",
                working: "\\text{contradiction}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: replace with evidence — e.g. 'A 2023 study found excessive homework correlates with anxiety.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Fix: remove or reframe the contradictory point.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result: coherent, evidenced argument.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Weaknesses: vague unsupported claims and a self-contradicting point. Fixed: 'Studies link excessive homework to stress and poorer sleep — that's why we should limit it, not eliminate it. Teachers who assign it reasonably agree quality matters more than quantity.'",
            commonErrors: [
              "Only listing weaknesses without fixing any — evaluation must lead to improvement.",
            ],
          },
        },
        {
          id: "cile-u6-speech-q16",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are writing the script for a short persuasive speech on an issue of your choice.",
          parts: [
            {
              label: "a",
              prompt:
                "Write an opening with a hook, greeting and clear purpose.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Give three main points, each with one supporting detail.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Use three rhetorical devices and label each.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Write a conclusion with a call to action and a delivery cue, then explain your structural choices.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Speech craft",
                statement:
                  "Hook → three points → devices → CTA ending, with delivery awareness.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Hook grabs attention; greeting and purpose are clear.",
                working: "\\text{opening}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "a",
                reasoning: "Audience is addressed.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "b",
                reasoning: "Three distinct main points each supported.",
                working: "\\text{points}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Support details are concrete.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Three genuine rhetorical devices used.",
                working: "\\text{devices}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Each device correctly labelled.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Conclusion summarises and calls to action.",
                working: "\\text{CTA}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Delivery cue included appropriately.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Structural choices explained convincingly.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) hook+greeting+purpose (b) three supported points (c) three labelled devices (d) CTA + delivery cue + explanation",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Effective opening.",
                part: "a",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Weak or missing.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Three supported points.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Unsupported or rambling.",
                part: "b",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Three labelled devices.",
                part: "c",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Missing or mislabelled.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Strong CTA + cue + explanation.",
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
              "In (d) ending with thanks instead of a call to action or memorable line.",
            ],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cile-u6-letters-speeches-notes",
      title: "Persuasive letters and speeches — revision notes",
      summary:
        "Formal letter conventions, persuasive content, and speech techniques.",
      sections: [
        {
          heading: "Letters",
          body: "Addresses + date → salutation → purpose first → reasons + evidence → specific request → sign-off ('Yours faithfully' unknown / 'Yours sincerely' known). Formal register.",
        },
        {
          heading: "Speeches",
          body: "Hook → three main points → call to action → memorable ending. Repetition, rhetorical questions, rule of three, direct address, pauses.",
        },
        {
          heading: "Writing checklist",
          body: "Is the purpose clear and early? Is the register appropriate? Are rhetorical devices serving the message? Does the ending compel action?",
        },
      ],
    },
  ],
};

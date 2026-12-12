import type { Lesson } from "../../../types.ts";

export const lesson71: Lesson = {
  id: "cile-u7-lesson-7-1",
  code: "7-1",
  title: "Transactional writing: formal and informal letters",
  goal: "I CAN write formal and informal letters appropriate to their purpose, audience and relationship.",
  standards: ["0861 Writing: transactional skills"],
  vocabulary: [
    {
      term: "Transactional writing",
      definition:
        "Writing with a practical purpose — letters, emails, reports, requests.",
    },
    {
      term: "Formal letter",
      definition:
        "A letter to someone in authority or an unknown recipient — structured and polite.",
    },
    {
      term: "Informal letter",
      definition:
        "A letter to friends or family — relaxed tone, personal content.",
    },
    {
      term: "Register",
      definition:
        "The level of formality — formal for authority, informal for friends.",
    },
    {
      term: "Salutation",
      definition:
        "The greeting — 'Dear Sir/Madam' (formal) or 'Dear Sam' (informal).",
    },
    {
      term: "Sign-off",
      definition:
        "The closing — 'Yours faithfully' (formal unknown) / 'Best wishes' (informal).",
    },
  ],
  concepts: [
    {
      id: "cile-u7-formal-informal",
      title: "Formal vs informal letters",
      skill:
        "Choose appropriate register, structure and conventions for formal and informal correspondence.",
      lesson: {
        sections: [
          {
            heading: "Formal letters",
            body: "- **Purpose**: complaints, requests, applications, official enquiries.\n- **Structure**: sender's address → date → recipient's address → salutation → body → sign-off.\n- **Register**: 'Dear Sir/Madam', 'I am writing to...', 'Yours faithfully'.\n- **Tone**: polite, respectful, objective.",
          },
          {
            heading: "Informal letters",
            body: "- **Purpose**: personal news, thanks, invitations, catching up.\n- **Structure**: less rigid — greeting, news, questions, sign-off.\n- **Register**: 'Dear Sam', 'How are you?', 'Best wishes', 'Love'.\n- **Tone**: warm, relaxed, personal — contractions fine.",
          },
          {
            heading: "Choosing the register",
            body: "Ask: Who is the recipient? What is our relationship? What is the purpose?\n\n- Head teacher, council, company → formal.\n- Friend, family, cousin → informal.\n- When in doubt, formal is safer.",
          },
        ],
        keyFormulas: [
          {
            name: "Register choice",
            statement:
              "Recipient + relationship + purpose = register. Authority/unknown → formal; friend/family → informal.",
          },
        ],
        workedExample: {
          problem:
            "Letter to a friend vs letter to the head teacher about a broken window — what changes?",
          solution:
            "Friend: 'Hey, guess what — I broke a window!' Informal, contractions, personal. Head teacher: 'I am writing to report damage to the library window. It occurred on Tuesday at approximately 3pm. I apologise for the damage.' Formal, structured, accountable.",
        },
      },
      questions: [
        {
          id: "cile-u7-reg-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which salutation is appropriate for a formal letter to an unknown recipient?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Dear Sir/Madam" },
              { id: "b", text: "Hi there" },
              { id: "c", text: "Dear Sam" },
              { id: "d", text: "Hey" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Salutation",
                statement:
                  "Formal letters use 'Dear Sir/Madam' or 'Dear [Title]'.",
              },
            ],
            steps: [
              {
                reasoning: "Unknown recipient requires formal salutation.",
                working: "\\text{'Dear Sir/Madam'}",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Dear Sir/Madam",
            commonErrors: ["Choosing (a) — 'Dear Sam' is informal."],
          },
        },
        {
          id: "cile-u7-reg-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Explain why register matters in letter writing.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Register",
                statement:
                  "Wrong register damages credibility — too casual seems rude, too formal seems distant.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Wrong register damages the relationship or the message's effectiveness.",
                working: "\\text{credibility}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Formal for authority shows respect; informal for friends shows warmth.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Register must match the relationship — too casual to authority seems rude, too formal to friends seems distant. Correct register shows social awareness and protects the message's effectiveness.",
            commonErrors: [
              "Saying 'it is a rule' — the reason is relational and rhetorical.",
            ],
          },
        },
        {
          id: "cile-u7-reg-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Rewrite this informal sentence for a formal letter: 'Hey, the computer in the library is busted again.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Formal register",
                statement: "Replace slang with precise, polite language.",
              },
            ],
            steps: [
              {
                reasoning: "Problem: 'Hey' and 'busted' are informal.",
                working: "\\text{informal}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: 'I am writing to report that the library computer is not functioning.'",
                working: "\\text{formal}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Add context: 'again' → 'for the second time this month'.",
                working: "\\text{context}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result: formal, precise, accountable.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'I am writing to report that the library computer is not functioning. This is the second time this month that it has been out of service. I would appreciate your assistance in resolving this matter.'",
            commonErrors: [
              "Keeping 'busted' or 'Hey' — formal register requires complete replacement.",
            ],
          },
        },
        {
          id: "cile-u7-reg-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You need to write two letters about the same issue: one to a friend, one to the head teacher.",
          parts: [
            { label: "a", prompt: "Choose a suitable issue.", marks: 1 },
            {
              label: "b",
              prompt: "Write the opening of the informal letter to a friend.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Write the opening of the formal letter to the head teacher.",
              marks: 3,
            },
            {
              label: "d",
              prompt:
                "Explain three differences in register, structure or tone.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Register comparison",
                statement:
                  "Same issue, different audience = different register, structure and tone.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Issue is suitable for both audiences.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning:
                  "Informal: relaxed greeting, personal tone, contractions.",
                working: "\\text{informal}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Sounds like a friend writing.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning:
                  "Formal: addresses, date, 'Dear Head Teacher', purpose-first.",
                working: "\\text{formal format}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Polite, structured, respectful.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Appropriate conventions.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Three differences identified.",
                working: "\\text{differences}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Differences accurately described.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Explanations link to audience.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) suitable issue (b) informal opening (c) formal opening (d) three register/structure/tone differences explained",
            levels: [
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Appropriate informal opening.",
                part: "b",
              },
              {
                level: "Level 1",
                marks: "0",
                descriptor: "Wrong register.",
                part: "b",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Correct formal conventions.",
                part: "c",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Three clear differences explained.",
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
              "In (d) listing differences without explaining why they matter for the audience.",
            ],
          },
        },
        {
          id: "cile-u7-reg-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which sign-off is appropriate for a formal letter to an unknown recipient?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Cheers" },
              { id: "b", text: "Yours faithfully" },
              { id: "c", text: "Love" },
              { id: "d", text: "See you soon" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Sign-off",
                statement:
                  "Formal letters to unknown recipients use 'Yours faithfully'.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Yours faithfully' matches an unknown formal recipient.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Yours faithfully",
            commonErrors: ["Choosing an informal sign-off such as 'Love'."],
          },
        },
        {
          id: "cile-u7-reg-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "State the main difference between a formal and an informal letter opening.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Openings",
                statement:
                  "Formal openings state purpose politely; informal openings are personal and relaxed.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Formal openings use structured politeness; informal openings use warmth and familiarity.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "A formal opening is polite and purpose-led ('I am writing to...'), while an informal opening is warm and personal ('How are you? I wanted to tell you...').",
            commonErrors: [
              "Describing length rather than register and purpose.",
            ],
          },
        },
        {
          id: "cile-u7-reg-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which opening is suitable for a formal letter to the school council?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Please read this when you get a chance, no rush.",
              },
              { id: "b", text: "Guess what happened at school today!" },
              { id: "c", text: "Hey, I need help with something." },
              {
                id: "d",
                text: "I am writing to request information about the school council's meeting schedule.",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Formal opening",
                statement:
                  "Formal correspondence states purpose clearly and politely.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(b) is direct, polite and appropriate for an official recipient.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(d)** I am writing to request information about the school council's meeting schedule.",
            commonErrors: [
              "Choosing (a) or (d) — they are too casual for the council.",
            ],
          },
        },
        {
          id: "cile-u7-reg-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Rewrite this informal letter greeting and close for a friend: 'Yo Sam, long time no see. Anyway, catch you later.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Informal conventions",
                statement:
                  "Informal letters use friendly greetings and warm sign-offs.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Keep the greeting warm but clear: 'Dear Sam' or 'Hi Sam'.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Use a friendly close: 'Best wishes', 'Take care' or 'See you soon'.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'Dear Sam, It has been too long since we last spoke. Anyway, I will catch up with you soon. Best wishes, [Name]'",
            commonErrors: [
              "Making the letter sound formal — informal letters should remain relaxed.",
            ],
          },
        },
        {
          id: "cile-u7-reg-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which feature most clearly makes a letter informal?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A formal date line" },
              { id: "b", text: "Use of contractions and personal detail" },
              { id: "c", text: "Use of full addresses" },
              { id: "d", text: "Use of 'Yours faithfully'" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Informal register",
                statement:
                  "Contractions and personal detail signal an informal relationship.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Contractions and personal detail create warmth and familiarity.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Use of contractions and personal detail",
            commonErrors: [
              "Confusing formal layout features with informal tone.",
            ],
          },
        },
        {
          id: "cile-u7-reg-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Rewrite this informal message as a formal letter opening: 'Hey, the school trip is on Friday and I need permission from my mum.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Formal rewrite",
                statement:
                  "Replace casual language with polite, complete and purpose-led phrasing.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Remove 'Hey' and use an appropriate salutation such as 'Dear Sir/Madam'.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "State the purpose clearly: 'I am writing to request permission for the school trip on Friday.'",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Use polite phrasing such as 'I would appreciate your consideration'.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'Dear Sir/Madam, I am writing to request permission for my daughter to attend the school trip on Friday. I would appreciate your consideration. Yours faithfully, [Name]'",
            commonErrors: ["Keeping 'need' without polite request language."],
          },
        },
        {
          id: "cile-u7-reg-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which recipient would normally require a formal letter?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Your younger sibling" },
              { id: "b", text: "A close friend" },
              { id: "c", text: "The local council officer" },
              { id: "d", text: "Your cousin" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Recipient",
                statement:
                  "Authority figures and unknown recipients require formal register.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A council officer is an authority figure and expects formal correspondence.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** The local council officer",
            commonErrors: [
              "Choosing a family member — close relationships use informal letters.",
            ],
          },
        },
        {
          id: "cile-u7-reg-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how the same request would change for a friend and for the head teacher.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Audience adaptation",
                statement:
                  "Register, structure and tone change with the recipient's authority and relationship.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Friend: use familiar greeting, contractions and casual phrasing.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Friend: personal tone and flexible structure are appropriate.",
                marks: 1,
                markCode: "AO3",
              },
              {
                reasoning:
                  "Head teacher: use addresses, formal salutation, purpose-first body and respectful sign-off.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Head teacher: evidence, politeness and clear request are needed.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "To a friend the request can be casual, warm and conversational; to the head teacher it must be formal, structured, polite and specific about what is needed.",
            commonErrors: [
              "Describing only wording without explaining audience and purpose.",
            ],
          },
        },
        {
          id: "cile-u7-reg-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which set of features belongs to a formal letter layout?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only a greeting and a signature" },
              { id: "b", text: "Nickname, emoji and casual joke" },
              { id: "c", text: "Bullet points and headings" },
              {
                id: "d",
                text: "Sender's address, date, recipient's address, salutation, sign-off",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Formal layout",
                statement:
                  "Formal letters include addresses, date, salutation and sign-off.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Formal correspondence follows a recognised layout for clarity and protocol.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(d)** Sender's address, date, recipient's address, salutation, sign-off",
            commonErrors: [
              "Choosing a feature list from an email or informal note.",
            ],
          },
        },
        {
          id: "cile-u7-reg-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Identify and correct the register slip: 'Dear Head Teacher, I am writing to inform you that the canteen is busted. Cheers.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Register correction",
                statement:
                  "Formal letters must not contain slang or informal sign-offs.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Busted' is slang and should become 'not functioning' or 'out of order'.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "'Cheers' is informal and should become 'Yours faithfully' or 'Kind regards'.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Corrected sentence keeps the formal meaning and conventions.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'Dear Head Teacher, I am writing to inform you that the canteen is not functioning. Yours faithfully, [Name]'",
            commonErrors: [
              "Correcting only one slip while leaving the other informal feature.",
            ],
          },
        },
        {
          id: "cile-u7-reg-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which closing is suitable for an informal letter to a friend?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Best wishes" },
              { id: "b", text: "I remain yours obediently" },
              { id: "c", text: "Yours faithfully" },
              { id: "d", text: "To whom it may concern" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Informal sign-off",
                statement:
                  "Informal letters use warm, simple closings such as 'Best wishes'.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Best wishes' is friendly and appropriate for a friend.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(a)** Best wishes",
            commonErrors: ["Choosing a ceremonial formal close."],
          },
        },
        {
          id: "cile-u7-reg-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Plan a formal letter reporting broken school equipment.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Formal report letter",
                statement:
                  "Formal letters state the issue, context, impact and requested action politely.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Include the formal layout: addresses, date, salutation and sign-off.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "State the problem and where/when it occurred.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Explain the impact on students or lessons.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Make a polite, specific request for repair or action.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Plan: formal layout → 'I am writing to report...' → equipment, location and date → effect on learning → request repair or guidance → 'Yours faithfully'.",
            commonErrors: [
              "Making accusations or demands instead of a polite request.",
            ],
          },
        },
      ],
    },
    {
      id: "cile-u7-emails-reports",
      title: "Emails and reports",
      skill:
        "Write effective emails and reports using appropriate conventions and structure.",
      lesson: {
        sections: [
          {
            heading: "Email conventions",
            body: "- **Subject line**: clear and specific — 'Request for library book renewal'.\n- **Greeting**: 'Dear Ms Khan' or 'Hello' — match the relationship.\n- **Body**: purpose first, then details, then request.\n- **Sign-off**: 'Kind regards' (formal) or 'Best' (semi-formal).",
          },
          {
            heading: "Report conventions",
            body: "- **Title**: states subject and purpose.\n- **Introduction**: why the report was written.\n- **Findings**: organised by headings — chronological, category, importance.\n- **Conclusion**: summary and recommendations.\n\nReports are factual, objective, third person — 'it was found that' not 'I think'.",
          },
        ],
        keyFormulas: [
          {
            name: "Email + report",
            statement:
              "Email: subject + greeting + purpose-first body + sign-off. Report: title + intro + headed findings + conclusion.",
          },
        ],
        workedExample: {
          problem: "Email subject line: 'About the trip'. Improve it.",
          solution:
            "'Year 9 Trip to Science Museum — Permission Slip Required' — specific, actionable, includes deadline/context.",
        },
      },
      questions: [
        {
          id: "cile-u7-email-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the most effective email subject line?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Hi" },
              { id: "b", text: "Stuff" },
              {
                id: "c",
                text: "Urgent: Assignment deadline extension request — Science, due Friday",
              },
              { id: "d", text: "Question about homework" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Subject line",
                statement:
                  "Specific, actionable, includes context and deadline.",
              },
            ],
            steps: [
              {
                reasoning: "(c) is specific, urgent, and actionable.",
                working: "\\text{specific/urgent}",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(c)** Urgent: Assignment deadline extension request — Science, due Friday",
            commonErrors: ["Choosing (b) — too vague to act on."],
          },
        },
        {
          id: "cile-u7-email-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "Why should the purpose of an email appear in the first paragraph?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Purpose-first",
                statement: "Busy readers need the request immediately.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Recipients skim — they need to know why you are writing instantly.",
                working: "\\text{skim}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Burying the purpose risks the email being ignored.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Recipients skim emails — the purpose must be clear immediately so they can decide whether to act, respond or file it.",
            commonErrors: [
              "Saying 'it is polite' — the reason is reader efficiency.",
            ],
          },
        },
        {
          id: "cile-u7-email-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A student writes a report using 'I think' and 'in my opinion' throughout. Rewrite the approach for an objective report.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Objective register",
                statement:
                  "Reports use third person and factual language, not personal opinion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Problem: 'I think' is subjective — reports must be objective.",
                working: "\\text{'I think'}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Fix: 'The findings suggest...' or 'It was observed that...'.",
                working: "\\text{objective}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Present evidence, not opinion — let facts speak.",
                working: "\\text{evidence}",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Result: credible, professional, objective.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Replace 'I think' with 'The findings suggest', 'It was observed that', or 'The data indicates' — reports present evidence objectively, not personal opinion.",
            commonErrors: [
              "Replacing 'I think' with 'I believe' — still subjective.",
            ],
          },
        },
        {
          id: "cile-u7-email-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "You are writing an email to your teacher requesting an extension on an assignment.",
          parts: [
            { label: "a", prompt: "Write a subject line.", marks: 1 },
            {
              label: "b",
              prompt: "Write the opening including greeting and purpose.",
              marks: 2,
            },
            {
              label: "c",
              prompt: "Explain your reason clearly and politely.",
              marks: 3,
            },
            {
              label: "d",
              prompt: "State your request and proposed new deadline.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Email conventions",
                statement:
                  "Subject + greeting + purpose + reason + request + sign-off.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Subject is specific and actionable.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Greeting appropriate to teacher.",
                working: "\\text{greeting}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "b",
                reasoning: "Purpose stated immediately.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "c",
                reasoning: "Reason is clear and honest.",
                working: "\\text{reason}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "Tone is polite and respectful.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "c",
                reasoning: "No excessive apology or justification.",
                marks: 1,
                markCode: "AO3",
              },
              {
                part: "d",
                reasoning: "Specific request with new deadline.",
                working: "\\text{request}",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Professional sign-off.",
                marks: 1,
                markCode: "AO2",
              },
              {
                part: "d",
                reasoning: "Complete and courteous.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "(a) specific subject (b) greeting + purpose (c) polite reason (d) specific request + deadline + sign-off",
            levels: [
              {
                level: "Level 1",
                marks: "1",
                descriptor: "Specific subject.",
                part: "a",
              },
              {
                level: "Level 2",
                marks: "1-2",
                descriptor: "Greeting + purpose.",
                part: "b",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Polite, clear reason.",
                part: "c",
              },
              {
                level: "Level 2",
                marks: "1",
                descriptor: "Partial.",
                part: "c",
              },
              {
                level: "Level 3",
                marks: "2-3",
                descriptor: "Specific request + deadline.",
                part: "d",
              },
              { level: "Level 2", marks: "1", descriptor: "Vague.", part: "d" },
            ],
            commonErrors: [
              "In (c) over-apologising or making excuses — state the reason once, politely.",
            ],
          },
        },
        {
          id: "cile-u7-email-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Where should the main purpose of a formal email appear?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "In the signature" },
              { id: "b", text: "In the first paragraph" },
              { id: "c", text: "Only in the subject line" },
              { id: "d", text: "Hidden in the last sentence" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Purpose-first",
                statement:
                  "Readers need the request or information immediately.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The first paragraph should make the purpose clear so the reader can respond efficiently.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** In the first paragraph",
            commonErrors: [
              "Choosing (a) — burying the purpose risks being ignored.",
            ],
          },
        },
        {
          id: "cile-u7-email-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Give one reason a report should use objective language.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Objective register",
                statement:
                  "Reports present evidence fairly rather than personal opinion.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Objective language makes the report credible and useful for decision-making.",
                marks: 1,
                markCode: "AO2",
              },
            ],
            finalAnswer:
              "Objective language keeps the report credible, fair and based on evidence rather than personal feeling.",
            commonErrors: ["Saying only that it sounds formal."],
          },
        },
        {
          id: "cile-u7-email-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which is the best order for a short report?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Introduction, conclusion, findings" },
              { id: "b", text: "Title, introduction, findings, conclusion" },
              { id: "c", text: "Conclusion, findings, introduction" },
              { id: "d", text: "Findings, introduction, conclusion" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Report structure",
                statement:
                  "A report moves from purpose to evidence to summary.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The title and introduction establish purpose before findings and conclusion.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(b)** Title, introduction, findings, conclusion",
            commonErrors: ["Putting findings before the introduction."],
          },
        },
        {
          id: "cile-u7-email-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "Rewrite this subject line to make it specific: 'About the trip'.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Specific subject",
                statement:
                  "A subject line should identify the event, issue and required action.",
              },
            ],
            steps: [
              {
                reasoning: "Name the trip and its purpose.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Add the action or deadline if relevant.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'Year 9 Science Museum Trip — Permission Slip and Payment Due Friday'",
            commonErrors: ["Keeping a vague subject such as 'Trip update'."],
          },
        },
        {
          id: "cile-u7-email-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which sign-off is most appropriate for a semi-formal email to a teacher?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Lots of love" },
              { id: "b", text: "Yours faithfully" },
              { id: "c", text: "Kind regards" },
              { id: "d", text: "TTYL" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Email sign-off",
                statement:
                  "'Kind regards' suits polite semi-formal school correspondence.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Kind regards' is respectful without sounding overly distant.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(c)** Kind regards",
            commonErrors: [
              "Choosing 'Yours faithfully' when the teacher is named.",
            ],
          },
        },
        {
          id: "cile-u7-email-q10",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Rewrite this report sentence objectively: 'I think the trip was amazing and everyone loved it.'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Objective wording",
                statement:
                  "Reports use evidence and impersonal phrasing rather than 'I think'.",
              },
            ],
            steps: [
              {
                reasoning: "Remove personal opinion markers such as 'I think'.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Replace emotional wording with measurable or observable language.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Use a phrase such as 'Feedback suggested' or 'Most students reported'.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'Feedback suggested that the trip was enjoyable, and most students reported a positive experience.'",
            commonErrors: [
              "Replacing 'I think' with 'I believe' — still subjective.",
            ],
          },
        },
        {
          id: "cile-u7-email-q11",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which greeting is appropriate when emailing a named teacher?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Hiya" },
              { id: "b", text: "Hey teacher" },
              { id: "c", text: "To whom it may concern" },
              { id: "d", text: "Dear Ms Khan" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Greeting",
                statement:
                  "Named recipients receive a respectful greeting with their title or name.",
              },
            ],
            steps: [
              {
                reasoning:
                  "'Dear Ms Khan' is polite, specific and appropriate.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer: "**(d)** Dear Ms Khan",
            commonErrors: [
              "Using 'To whom it may concern' when the recipient is known.",
            ],
          },
        },
        {
          id: "cile-u7-email-q12",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Improve this vague email request: 'Can you do something about the books?'",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Specific request",
                statement:
                  "An effective request states what, where, when and what action is needed.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Identify the problem: library books are damaged or missing.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "State the desired action clearly: replace, repair or reorder.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Add relevant detail such as location and examples.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Keep the tone polite and include a clear request.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "'Dear Librarian, I am writing to report that several books in the Year 9 section are damaged or missing. I would appreciate it if replacements could be ordered. Kind regards, [Name]'",
            commonErrors: [
              "Making the request longer without making it clearer.",
            ],
          },
        },
        {
          id: "cile-u7-email-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why are headings useful in a report?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "They add personal opinion" },
              { id: "b", text: "They replace evidence" },
              {
                id: "c",
                text: "They organise findings and help readers navigate",
              },
              { id: "d", text: "They make the report longer" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Headings",
                statement: "Headings signal the organisation of information.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Headings group related findings so the reader can locate information quickly.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(c)** They organise findings and help readers navigate",
            commonErrors: [
              "Thinking headings are decorative rather than structural.",
            ],
          },
        },
        {
          id: "cile-u7-email-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A report contains findings but no introduction or conclusion. Explain the effect and suggest corrections.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Report completeness",
                statement:
                  "Introduction states purpose; conclusion summarises findings and recommendations.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Without an introduction, the reader does not know why the report was written.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Without a conclusion, findings are not summarised or turned into recommendations.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Add a short purpose statement at the start and a summary/recommendation at the end.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "The report lacks context and a final judgement. Add an introduction explaining the purpose and a conclusion summarising key findings and recommendations.",
            commonErrors: [
              "Repeating findings in the conclusion instead of summarising them.",
            ],
          },
        },
        {
          id: "cile-u7-email-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which report title is most effective?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "My thoughts" },
              { id: "b", text: "Untitled document" },
              {
                id: "c",
                text: "School Trip Survey Findings and Recommendations",
              },
              { id: "d", text: "Report" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Report title",
                statement:
                  "A title should name the subject and indicate the report's focus.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The title identifies the topic and type of information contained.",
                marks: 1,
                markCode: "AO1",
              },
            ],
            finalAnswer:
              "**(c)** School Trip Survey Findings and Recommendations",
            commonErrors: ["Choosing a generic title with no subject."],
          },
        },
        {
          id: "cile-u7-email-q16",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Draft the key elements of a formal email asking for a meeting with your teacher.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "convention",
                name: "Email conventions",
                statement:
                  "Subject, greeting, purpose, request, context and sign-off are all required.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Write a specific subject line such as 'Request for meeting about coursework'.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Use a respectful greeting and state the purpose immediately.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning:
                  "Explain briefly why the meeting is needed and suggest a suitable time.",
                marks: 1,
                markCode: "AO2",
              },
              {
                reasoning: "Close politely with an appropriate sign-off.",
                marks: 1,
                markCode: "AO3",
              },
            ],
            finalAnswer:
              "Subject: Request for meeting about coursework. Greeting: Dear Ms Khan. Purpose: ask to discuss progress. Reason/context: one sentence. Request: propose a time. Sign-off: Kind regards.",
            commonErrors: ["Omitting the subject line or burying the request."],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cile-u7-transactional-notes",
      title: "Transactional writing — revision notes",
      summary:
        "Formal/informal letters, emails and reports — conventions and structure.",
      sections: [
        {
          heading: "Letters and emails",
          body: "Formal: addresses, date, salutation, purpose-first, evidence, sign-off. Informal: relaxed greeting, personal news, warm sign-off. Register must match relationship.",
        },
        {
          heading: "Reports",
          body: "Title, introduction, headed findings, conclusion. Objective third person — 'it was found that', not 'I think'.",
        },
        {
          heading: "Writing checklist",
          body: "Is the purpose clear early? Is the register appropriate? Are conventions followed? Is the request specific?",
        },
      ],
    },
  ],
};

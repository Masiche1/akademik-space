import type { Lesson } from "../../../types.ts";
import { mcqQ, ms, openQ } from "../helpers.ts";

export const lesson32: Lesson = {
  id: "pyppe-u3-lesson-3-2",
  code: "3-2",
  title: "Resilience and Mental Health",
  goal: "I CAN build resilience, recognise signs of stress and know how to seek support for mental wellbeing.",
  standards: [
    "PYP PSPE: Wellness",
    "PYP PSPE: Identity",
    "PYP transdisciplinary theme: Who We Are",
  ],
  vocabulary: [
    {
      term: "Resilience",
      definition: "The ability to recover from setbacks and keep going.",
    },
    {
      term: "Stress",
      definition:
        "A feeling of pressure or worry that can affect body and mind.",
    },
    {
      term: "Mental health",
      definition: "The state of emotional and psychological wellbeing.",
    },
    {
      term: "Support network",
      definition: "People who can help, such as family, teachers or friends.",
    },
    {
      term: "Coping",
      definition: "Ways of managing difficult feelings or situations.",
    },
    {
      term: "Growth mindset",
      definition:
        "Believing abilities can improve through effort and learning.",
    },
  ],
  concepts: [
    {
      id: "pyppe-u3-resilience",
      title: "Building resilience",
      skill:
        "Develop resilience by reframing setbacks, using coping strategies and seeking support.",
      lesson: {
        sections: [
          {
            heading: "Setbacks are part of learning",
            body: "Resilience means bouncing back after mistakes, failure or disappointment. It does not mean never feeling sad; it means having ways to recover. Resilient people see setbacks as information, not final verdicts.",
          },
          {
            heading: "Coping builds strength",
            body: "Coping strategies include talking to someone, breathing, exercise, problem-solving and positive self-talk. Support from trusted people strengthens resilience. Asking for help is a sign of strength, not weakness.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pyppe-u3-l32-c1-q1",
          "foundation",
          "Which best describes resilience?",
          [
            ["a", "Never feeling sad"],
            ["b", "Recovering from setbacks and continuing"],
            ["c", "Avoiding all challenges"],
            ["d", "Always succeeding first try"],
          ],
          "b",
          [
            [
              "definition",
              "Resilience",
              "Resilience is the ability to recover from difficult experiences.",
            ],
          ],
          [
            [
              "Resilience involves recovery after setbacks, not avoiding feelings or challenges.",
              1,
              "B",
            ],
          ],
          "**(b)** Recovering from setbacks and continuing",
          ["Thinking resilience means no sadness or no failure."],
        ),
        openQ(
          "pyppe-u3-l32-c1-q2",
          "core",
          2,
          "Name two coping strategies for difficult feelings.",
          [
            [
              "technique",
              "Coping strategies",
              "Strategies include talking, breathing, exercise and problem-solving.",
            ],
          ],
          [
            ["Name one strategy such as deep breathing or talking.", 1, "M"],
            [
              "Name a second strategy such as exercise or problem-solving.",
              1,
              "A",
            ],
          ],
          "Examples: deep breaths, talk to trusted adult, walk, write feelings, solve the problem.",
          {
            commonErrors: [
              "Strategies that increase harm.",
              "Only one strategy.",
            ],
          },
        ),
        openQ(
          "pyppe-u3-l32-c1-q3",
          "challenge",
          3,
          "Explain how reframing a setback can build resilience.",
          [
            [
              "principle",
              "Reframing",
              "Viewing setbacks as learning opportunities supports recovery.",
            ],
          ],
          [
            [
              "A setback can feel like failure if viewed only as a loss.",
              1,
              "M",
            ],
            ["Reframing sees it as information about what to improve.", 1, "M"],
            ["Conclude that positive framing supports persistence.", 1, "A"],
          ],
          "Reframing turns setbacks into learning opportunities, which supports recovery and persistence.",
          {
            commonErrors: [
              "Ignoring emotions completely.",
              "Treating failure as final.",
            ],
          },
        ),
        openQ(
          "pyppe-u3-l32-c1-q4",
          "challenge",
          6,
          "A student fails a test they studied hard for.",
          [
            [
              "context",
              "Academic setback",
              "Failure can trigger disappointment; resilience helps recover.",
            ],
          ],
          [
            ["a", "Name two feelings the student might have.", 1, "M"],
            [
              "a",
              "Examples: disappointment, anger, worry, self-doubt.",
              1,
              "A",
            ],
            ["b", "Suggest two constructive responses.", 1, "M"],
            [
              "b",
              "Examples: review mistakes, ask teacher, try again, manage expectations.",
              1,
              "R",
            ],
            ["c", "Explain how the response builds resilience.", 1, "M"],
            [
              "c",
              "It turns failure into a learning step and reduces helplessness.",
              1,
              "A",
            ],
          ],
          "(a) Disappointment/anger. (b) Review mistakes, ask teacher. (c) Turns failure into learning.",
          {
            parts: [
              { label: "a", prompt: "Name two feelings.", marks: 2 },
              { label: "b", prompt: "Suggest two responses.", marks: 2 },
              { label: "c", prompt: "Explain resilience link.", marks: 2 },
            ],
            commonErrors: ["Giving up permanently.", "Blaming only luck."],
          },
        ),
        mcqQ(
          "pyppe-u3-l32-c1-q5",
          "foundation",
          "Resilience means...",
          [
            ["a", "Recovering from setbacks and continuing"],
            ["b", "Never feeling sad"],
            ["c", "Avoiding all challenges"],
            ["d", "Always winning first try"],
          ],
          "a",
          [
            [
              "definition",
              "Resilience",
              "Resilience is the ability to recover and keep going.",
            ],
          ],
          [
            [
              "Resilience involves bouncing back, not avoiding feelings.",
              1,
              "B",
            ],
          ],
          "**(a)** Recovering from setbacks and continuing",
          ["Thinking resilience means no sadness."],
        ),
        mcqQ(
          "pyppe-u3-l32-c1-q6",
          "core",
          "How can positive self-talk build resilience?",
          [
            ["a", "It helps you see setbacks as chances to learn"],
            ["b", "It ignores problems"],
            ["c", "It guarantees success"],
            ["d", "It replaces effort"],
          ],
          "a",
          [
            [
              "principle",
              "Self-talk",
              "Encouraging inner speech supports persistence.",
            ],
          ],
          [["Positive framing keeps motivation after setbacks.", 1, "B"]],
          "**(a)** It helps you see setbacks as chances to learn",
          ["Thinking self-talk removes effort."],
        ),
        mcqQ(
          "pyppe-u3-l32-c1-q7",
          "foundation",
          "Which is a coping strategy for difficult feelings?",
          [
            ["a", "Talking to a trusted person or taking deep breaths"],
            ["b", "Hitting something"],
            ["c", "Shutting everyone out forever"],
            ["d", "Giving up completely"],
          ],
          "a",
          [
            [
              "technique",
              "Coping strategies",
              "Talking, breathing and problem-solving help manage feelings.",
            ],
          ],
          [["Healthy coping strategies support recovery safely.", 1, "B"]],
          "**(a)** Talking to a trusted person or taking deep breaths",
          ["Choosing harmful or avoidant strategies."],
        ),
        mcqQ(
          "pyppe-u3-l32-c1-q8",
          "core",
          "Why do setbacks sometimes help learning?",
          [
            ["a", "They show what to improve and build resilience"],
            ["b", "They always mean failure"],
            ["c", "They have no value"],
            ["d", "They only happen to others"],
          ],
          "a",
          [
            [
              "principle",
              "Setbacks as information",
              "Mistakes reveal gaps and build recovery skills.",
            ],
          ],
          [["Setbacks provide information for improvement.", 1, "B"]],
          "**(a)** They show what to improve and build resilience",
          ["Treating setbacks as final verdicts."],
        ),
        mcqQ(
          "pyppe-u3-l32-c1-q9",
          "challenge",
          "Why is asking for help part of resilience?",
          [
            ["a", "It connects you to support that speeds recovery"],
            ["b", "It means you are weak"],
            ["c", "Resilience means coping alone"],
            ["d", "Help is never useful"],
          ],
          "a",
          [
            [
              "principle",
              "Support and resilience",
              "Support strengthens the ability to recover.",
            ],
          ],
          [["Using support is a strength that aids recovery.", 1, "B"]],
          "**(a)** It connects you to support that speeds recovery",
          ["Stigmatising help-seeking."],
        ),
        mcqQ(
          "pyppe-u3-l32-c1-q10",
          "core",
          "A 'growth mindset' means...",
          [
            ["a", "Believing abilities can improve through effort"],
            ["b", "Believing you are born perfect"],
            ["c", "Avoiding all challenges"],
            ["d", "Thinking mistakes are shameful"],
          ],
          "a",
          [
            [
              "definition",
              "Growth mindset",
              "Abilities can grow through effort and learning.",
            ],
          ],
          [["Growth mindset supports persistence after difficulty.", 1, "B"]],
          "**(a)** Believing abilities can improve through effort",
          ["Confusing growth mindset with fixed ideas."],
        ),
        openQ(
          "pyppe-u3-l32-c1-q11",
          "core",
          2,
          "Name two coping strategies and explain when each is useful.",
          [
            [
              "technique",
              "Coping strategies",
              "Different strategies suit different situations.",
            ],
          ],
          [
            ["Name one strategy such as deep breathing or talking.", 1, "M"],
            ["Explain when it helps, such as anger or worry.", 1, "A"],
          ],
          "Example: breathing for worry; problem-solving for a difficult task.",
          {
            commonErrors: ["Strategies without context.", "Only one strategy."],
          },
        ),
        openQ(
          "pyppe-u3-l32-c1-q12",
          "core",
          3,
          "Explain how viewing a mistake as information builds resilience.",
          [
            [
              "principle",
              "Mistakes as feedback",
              "Mistakes show what to improve rather than proving failure.",
            ],
          ],
          [
            ["A mistake can feel like failure if seen as a verdict.", 1, "M"],
            ["As information, it shows exactly what to practise.", 1, "M"],
            ["Conclude that this view supports trying again.", 1, "A"],
          ],
          "Seeing mistakes as information turns them into learning steps that build resilience.",
          {
            commonErrors: [
              "Ignoring the emotional side.",
              "Treating mistakes as final.",
            ],
          },
        ),
        openQ(
          "pyppe-u3-l32-c1-q13",
          "challenge",
          4,
          "A student loses a sports final and says, 'I am hopeless at everything.'",
          [
            [
              "context",
              "Overgeneralising setback",
              "One loss is being stretched into a false belief about everything.",
            ],
            [
              "principle",
              "Reframing",
              "Specific, accurate views support recovery better than overgeneralisation.",
            ],
          ],
          [
            ["a", "Name two problems with 'hopeless at everything'.", 1, "M"],
            [
              "a",
              "Examples: overgeneralises one event, ignores other strengths.",
              1,
              "A",
            ],
            ["b", "Suggest a more accurate way to see the loss.", 1, "M"],
            [
              "b",
              "Example: 'I lost this game; I can learn from what happened.'",
              1,
              "R",
            ],
          ],
          "(a) Overgeneralises/ignores strengths. (b) 'I lost this game; I can learn.'",
          {
            parts: [
              { label: "a", prompt: "Name two problems.", marks: 2 },
              { label: "b", prompt: "Suggest accurate view.", marks: 2 },
            ],
            commonErrors: [
              "Agreeing with hopeless view.",
              "No alternative framing.",
            ],
          },
        ),
        openQ(
          "pyppe-u3-l32-c1-q14",
          "challenge",
          6,
          "Create a 'Bounce Back' plan for a student who failed a test.",
          [
            [
              "skill",
              "Resilience planning",
              "A plan combines coping, support and a growth view.",
            ],
            [
              "context",
              "Test failure",
              "The plan should help the student recover and try again.",
            ],
          ],
          [
            ["a", "Name two feelings the student might have.", 1, "M"],
            ["a", "Examples: disappointment, worry, self-doubt.", 1, "A"],
            ["b", "Suggest two constructive actions.", 1, "M"],
            [
              "b",
              "Examples: review mistakes with teacher, try a new study method.",
              1,
              "R",
            ],
            ["c", "Name one support person to talk to.", 1, "M"],
            ["c", "Example: parent, teacher or counsellor.", 1, "A"],
          ],
          "(a) Disappointment/worry. (b) Review mistakes/new method. (c) Trusted adult.",
          {
            parts: [
              { label: "a", prompt: "Name two feelings.", marks: 2 },
              { label: "b", prompt: "Suggest two actions.", marks: 2 },
              { label: "c", prompt: "Name one support person.", marks: 2 },
            ],
            commonErrors: ["No feelings acknowledged.", "No support person."],
          },
        ),
        {
          id: "pyppe-u3-l32-c1-q15",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A student practises resilience by trying a hard puzzle. On Monday they fail 2 times, on Tuesday 3 times and on Wednesday 1 time before succeeding. (a) How many total attempts did it take? (b) How many more attempts did Tuesday need compared to Wednesday?",
          parts: [
            {
              label: "a",
              prompt: "Total failed attempts before success.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Difference between Tuesday and Wednesday attempts.",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 6 },
              { label: "b", answer: 2 },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Adding and subtracting",
                "Add failed attempts; subtract Wednesday from Tuesday.",
              ],
            ],
            [
              ["a", "2 plus 3 plus 1 failed attempts gives 6 total.", 1, "M"],
              [
                "b",
                "3 Tuesday attempts minus 1 Wednesday attempt gives a difference of 2.",
                1,
                "M",
              ],
            ],
            "(a) 6 attempts; (b) 2 attempts",
            ["Including the successful attempt or subtracting wrongly."],
          ),
        },
        {
          id: "pyppe-u3-l32-c1-q16",
          difficulty: "core",
          totalMarks: 2,
          stem: "A resilience journal asks students to write 3 things they tried and 2 things they learned each week. Over 4 weeks, how many total entries are planned? (a) How many things tried in total? (b) How many things learned in total?",
          parts: [
            {
              label: "a",
              prompt: "Total things tried over 4 weeks.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Total things learned over 4 weeks.",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 12 },
              { label: "b", answer: 8 },
            ],
          },
          markscheme: ms(
            [["method", "Multiplying", "Multiply weekly entries by 4 weeks."]],
            [
              [
                "a",
                "3 tried per week by 4 weeks gives 12 things tried.",
                1,
                "M",
              ],
              [
                "b",
                "2 learned per week by 4 weeks gives 8 things learned.",
                1,
                "M",
              ],
            ],
            "(a) 12 things tried; (b) 8 things learned",
            ["Using the wrong weekly numbers."],
          ),
        },
      ],
    },
    {
      id: "pyppe-u3-mental-health",
      title: "Mental health awareness",
      skill:
        "Recognise signs of stress or low mood and know how to seek appropriate support.",
      lesson: {
        sections: [
          {
            heading: "Mental health matters",
            body: "Mental health includes emotions, thoughts and ability to cope. Everyone has ups and downs, but persistent sadness, worry, anger or withdrawal may signal a problem. Mental health is as important as physical health.",
          },
          {
            heading: "Support is available",
            body: "Trusted adults, teachers, counsellors, family and friends can help. If someone talks about harming themselves or feels unsafe, it is important to tell a trusted adult immediately. Asking for help is responsible and courageous.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pyppe-u3-l32-c2-q1",
          "foundation",
          "Which is a sign that someone may need support?",
          [
            ["a", "Feeling happy and energetic"],
            ["b", "Persistent sadness or worry that affects daily life"],
            ["c", "Enjoying hobbies"],
            ["d", "Sleeping well"],
          ],
          "b",
          [
            [
              "definition",
              "Mental health",
              "Persistent sadness or worry affecting daily life may signal a need for support.",
            ],
          ],
          [
            [
              "Persistent low mood or worry affecting life is a warning sign; positive signs are not.",
              1,
              "B",
            ],
          ],
          "**(b)** Persistent sadness or worry that affects daily life",
          ["Thinking only physical signs matter."],
        ),
        openQ(
          "pyppe-u3-l32-c2-q2",
          "core",
          2,
          "Name two trusted people a student could talk to for support.",
          [
            [
              "definition",
              "Support network",
              "Trusted adults and friends can provide help and safety.",
            ],
          ],
          [
            ["Name one adult such as parent or teacher.", 1, "M"],
            ["Name a second person such as counsellor or friend.", 1, "A"],
          ],
          "Examples: parent, teacher, school counsellor, doctor, trusted friend.",
          { commonErrors: ["Only peers with no adult.", "Naming strangers."] },
        ),
        openQ(
          "pyppe-u3-l32-c2-q3",
          "challenge",
          3,
          "Explain why telling a trusted adult is important when someone feels unsafe or talks about self-harm.",
          [
            [
              "principle",
              "Safety and support",
              "Immediate adult support protects safety and connects to help.",
            ],
          ],
          [
            ["Self-harm or unsafe feelings need professional support.", 1, "M"],
            ["Adults can provide safety, guidance and resources.", 1, "M"],
            [
              "Conclude that telling is responsible, not betraying trust.",
              1,
              "A",
            ],
          ],
          "Telling a trusted adult ensures safety and connects the person to appropriate help.",
          {
            commonErrors: [
              "Keeping dangerous secrets.",
              "Thinking it is betrayal.",
            ],
          },
        ),
        openQ(
          "pyppe-u3-l32-c2-q4",
          "challenge",
          6,
          "A friend seems withdrawn and says they feel 'empty' most days.",
          [
            [
              "context",
              "Mental health scenario",
              "Persistent low mood needs empathy and adult support.",
            ],
          ],
          [
            [
              "a",
              "Name two signs that this may be more than ordinary sadness.",
              1,
              "M",
            ],
            [
              "a",
              "Examples: persistent duration, withdrawal, affecting daily life.",
              1,
              "A",
            ],
            ["b", "Suggest two supportive actions.", 1, "M"],
            [
              "b",
              "Examples: listen without judging, spend time together, encourage adult help.",
              1,
              "R",
            ],
            [
              "c",
              "Explain why involving a trusted adult is important.",
              1,
              "M",
            ],
            [
              "c",
              "Adults can provide professional support and ensure safety.",
              1,
              "A",
            ],
          ],
          "(a) Persistent/withdrawal. (b) Listen, encourage adult help. (c) Adults provide professional support.",
          {
            parts: [
              { label: "a", prompt: "Name two signs.", marks: 2 },
              { label: "b", prompt: "Suggest two actions.", marks: 2 },
              { label: "c", prompt: "Explain adult involvement.", marks: 2 },
            ],
            commonErrors: ["Ignoring persistence.", "Keeping it secret."],
          },
        ),
        mcqQ(
          "pyppe-u3-l32-c2-q5",
          "foundation",
          "Mental health is...",
          [
            ["a", "The state of emotional and psychological wellbeing"],
            ["b", "Only about being happy"],
            ["c", "Only physical health"],
            ["d", "Something that never changes"],
          ],
          "a",
          [
            [
              "definition",
              "Mental health",
              "Mental health covers emotions, thoughts and ability to cope.",
            ],
          ],
          [
            [
              "Mental health includes emotions, thoughts and coping, with natural ups and downs.",
              1,
              "B",
            ],
          ],
          "**(a)** The state of emotional and psychological wellbeing",
          ["Reducing mental health to constant happiness."],
        ),
        mcqQ(
          "pyppe-u3-l32-c2-q6",
          "core",
          "Everyone having ups and downs means...",
          [
            [
              "a",
              "Normal feelings come and go, but persistent problems may need support",
            ],
            ["b", "Problems are always serious"],
            ["c", "Feelings never change"],
            ["d", "Support is never needed"],
          ],
          "a",
          [
            [
              "principle",
              "Normal versus persistent",
              "Temporary feelings are normal; persistent ones may signal need.",
            ],
          ],
          [
            [
              "Normal fluctuations differ from persistent problems needing help.",
              1,
              "B",
            ],
          ],
          "**(a)** Normal feelings come and go, but persistent problems may need support",
          ["Confusing normal ups and downs with problems."],
        ),
        mcqQ(
          "pyppe-u3-l32-c2-q7",
          "foundation",
          "Which is a warning sign someone may need support?",
          [
            ["a", "Persistent sadness or worry that affects daily life"],
            ["b", "Feeling happy sometimes"],
            ["c", "Enjoying a hobby"],
            ["d", "Having a good day"],
          ],
          "a",
          [
            [
              "definition",
              "Warning signs",
              "Persistent low mood affecting daily life signals need for support.",
            ],
          ],
          [
            [
              "Ongoing sadness or worry affecting function is a sign to seek help.",
              1,
              "B",
            ],
          ],
          "**(a)** Persistent sadness or worry that affects daily life",
          ["Missing the difference between normal and persistent."],
        ),
        mcqQ(
          "pyppe-u3-l32-c2-q8",
          "core",
          "Why is mental health as important as physical health?",
          [
            ["a", "Both affect how we feel, think and cope daily"],
            ["b", "Only physical matters"],
            ["c", "Mental health never matters"],
            ["d", "They are unrelated"],
          ],
          "a",
          [
            [
              "principle",
              "Mental health importance",
              "Mental and physical health are equally vital for wellbeing.",
            ],
          ],
          [["Both affect daily functioning and overall wellbeing.", 1, "B"]],
          "**(a)** Both affect how we feel, think and cope daily",
          ["Prioritising only physical health."],
        ),
        mcqQ(
          "pyppe-u3-l32-c2-q9",
          "challenge",
          "Why is telling a trusted adult about serious feelings important?",
          [
            ["a", "Adults can provide safety and connect you to proper help"],
            ["b", "It is always pointless"],
            ["c", "It is betrayal"],
            ["d", "Adults cannot help"],
          ],
          "a",
          [
            [
              "principle",
              "Support seeking",
              "Trusted adults offer safety, guidance and resources.",
            ],
          ],
          [["Telling ensures safety and access to appropriate help.", 1, "B"]],
          "**(a)** Adults can provide safety and connect you to proper help",
          ["Keeping dangerous secrets."],
        ),
        mcqQ(
          "pyppe-u3-l32-c2-q10",
          "core",
          "Which is a healthy coping strategy for stress?",
          [
            ["a", "Deep breathing, exercise or talking to someone"],
            ["b", "Hiding feelings forever"],
            ["c", "Taking it out on others"],
            ["d", "Ignoring the problem"],
          ],
          "a",
          [
            [
              "technique",
              "Coping strategies",
              "Breathing, movement and trusted talk manage stress safely.",
            ],
          ],
          [["Healthy strategies reduce stress safely.", 1, "B"]],
          "**(a)** Deep breathing, exercise or talking to someone",
          ["Choosing harmful or avoidant strategies."],
        ),
        mcqQ(
          "pyppe-u3-l32-c2-q11",
          "foundation",
          "A 'support network' includes...",
          [
            ["a", "Family, teachers, counsellors and trusted friends"],
            ["b", "Only strangers"],
            ["c", "No one"],
            ["d", "Only doctors"],
          ],
          "a",
          [
            [
              "definition",
              "Support network",
              "Networks include family, teachers and trusted people.",
            ],
          ],
          [["Many trusted people can form a support network.", 1, "B"]],
          "**(a)** Family, teachers, counsellors and trusted friends",
          ["Limiting or misidentifying support."],
        ),
        openQ(
          "pyppe-u3-l32-c2-q12",
          "core",
          2,
          "Name two warning signs that someone may need mental health support.",
          [
            [
              "definition",
              "Warning signs",
              "Persistent changes in mood or behaviour may signal need.",
            ],
          ],
          [
            ["Name one sign such as persistent sadness or withdrawal.", 1, "M"],
            [
              "Name a second sign such as affecting school or friendships.",
              1,
              "A",
            ],
          ],
          "Example: persistent worry; withdrawing from friends and activities.",
          {
            commonErrors: [
              "Normal feelings mistaken for signs.",
              "Only one sign.",
            ],
          },
        ),
        openQ(
          "pyppe-u3-l32-c2-q13",
          "core",
          3,
          "Explain why it is okay to have different feelings on different days.",
          [
            [
              "principle",
              "Emotional variation",
              "Feelings naturally change with situations and are temporary.",
            ],
          ],
          [
            ["Different events create different feelings.", 1, "M"],
            ["Feelings can change quickly and are normal.", 1, "M"],
            [
              "Conclude that noticing changes helps self-understanding.",
              1,
              "A",
            ],
          ],
          "Feelings change naturally; noticing them builds understanding and coping.",
          {
            commonErrors: [
              "Expecting constant happiness.",
              "Treating all feelings as problems.",
            ],
          },
        ),
        openQ(
          "pyppe-u3-l32-c2-q14",
          "challenge",
          4,
          "A friend says, 'I feel sad a lot lately, but I don't want to bother anyone.'",
          [
            [
              "context",
              "Reluctant help-seeker",
              "Feeling reluctant is common; support is still important.",
            ],
            [
              "principle",
              "Encouraging support",
              "Gently encouraging help-seeking is caring, not pushing.",
            ],
          ],
          [
            ["a", "Name two ways you could respond supportively.", 1, "M"],
            [
              "a",
              "Examples: listen, say it is okay to ask for help, suggest talking to an adult.",
              1,
              "A",
            ],
            ["b", "Explain why not 'bothering' is a misconception.", 1, "M"],
            [
              "b",
              "Trusted adults want to help; sharing is not a burden.",
              1,
              "R",
            ],
          ],
          "(a) Listen/encourage adult talk. (b) Sharing is not a burden.",
          {
            parts: [
              { label: "a", prompt: "Name two responses.", marks: 2 },
              { label: "b", prompt: "Explain misconception.", marks: 2 },
            ],
            commonErrors: [
              "Ignoring the friend.",
              "Agreeing they should not bother anyone.",
            ],
          },
        ),
        openQ(
          "pyppe-u3-l32-c2-q15",
          "challenge",
          6,
          "Design a 'Mental Health Check-In' a class could use.",
          [
            [
              "skill",
              "Wellbeing reflection",
              "Check-ins help notice mood changes early.",
            ],
            [
              "context",
              "Class check-in",
              "The check-in should be private, simple and supportive.",
            ],
          ],
          [
            ["a", "Name two questions for the check-in.", 1, "M"],
            [
              "a",
              "Examples: 'How are you feeling today?' or 'How is your energy?'",
              1,
              "A",
            ],
            ["b", "Explain how check-ins help.", 1, "M"],
            ["b", "They spot changes early so support can be offered.", 1, "R"],
            [
              "c",
              "Suggest what to do if someone reports feeling unsafe.",
              1,
              "M",
            ],
            ["c", "Tell a trusted adult immediately.", 1, "A"],
          ],
          "(a) Two questions. (b) Spot changes early. (c) Tell trusted adult.",
          {
            parts: [
              { label: "a", prompt: "Name two questions.", marks: 2 },
              { label: "b", prompt: "Explain benefit.", marks: 2 },
              { label: "c", prompt: "Suggest unsafe response.", marks: 2 },
            ],
            commonErrors: ["Public shaming questions.", "No safety response."],
          },
        ),
        {
          id: "pyppe-u3-l32-c2-q16",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A wellbeing scale runs from 1 (very low) to 5 (very good). A student rates their week as 2, then 4, then 3. (a) What is the middle rating? (b) How many days did they rate their week at 3 or above?",
          parts: [
            { label: "a", prompt: "Middle rating value.", marks: 1 },
            { label: "b", prompt: "Days rated 3 or above.", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 3 },
              { label: "b", answer: 2 },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Ordering and counting",
                "Order the ratings 2, 3, 4; count those at 3 or above.",
              ],
            ],
            [
              ["a", "Ordered as 2, 3, 4, the middle rating is 3.", 1, "M"],
              [
                "b",
                "Ratings of 4 and 3 are at or above 3, giving 2 days.",
                1,
                "M",
              ],
            ],
            "(a) 3; (b) 2 days",
            ["Including the rating of 2 by mistake."],
          ),
        },
      ],
    },
  ],
};

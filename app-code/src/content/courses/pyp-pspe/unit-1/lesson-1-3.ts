import type { Lesson } from "../../../types.ts";
import { mcqQ, ms, openQ } from "../helpers.ts";

export const lesson13: Lesson = {
  id: "pyppe-u1-lesson-1-3",
  code: "1-3",
  title: "Wellbeing and Self-Care",
  goal: "I CAN describe the parts of wellbeing and choose healthy self-care routines for body and mind.",
  standards: [
    "PYP PSPE: Wellness",
    "PYP PSPE: Identity",
    "PYP transdisciplinary theme: Who We Are",
  ],
  vocabulary: [
    {
      term: "Wellbeing",
      definition:
        "A state of feeling healthy, happy and able to cope with life.",
    },
    {
      term: "Self-care",
      definition: "Actions that support physical, emotional and mental health.",
    },
    { term: "Routine", definition: "Regular habits that support wellbeing." },
    {
      term: "Balance",
      definition: "Giving enough attention to different parts of life.",
    },
    {
      term: "Resilience",
      definition: "The ability to recover from difficult experiences.",
    },
    {
      term: "Support network",
      definition: "People who can help you when you need it.",
    },
  ],
  concepts: [
    {
      id: "pyppe-u1-wellbeing",
      title: "Parts of wellbeing",
      skill:
        "Describe physical, emotional, social and mental aspects of wellbeing and their connection.",
      lesson: {
        sections: [
          {
            heading: "Wellbeing is connected",
            body: "Wellbeing includes physical health, emotions, relationships, learning and sense of purpose. When one area suffers, others may be affected. Good sleep supports mood; good friendships support resilience; meaningful activities support motivation.",
          },
          {
            heading: "Balance matters",
            body: "People need balance between work, play, rest and relationships. Too much of one thing can crowd out others. Checking in regularly helps identify what needs attention before small problems grow.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pyppe-u1-l13-c1-q1",
          "foundation",
          "Which is part of wellbeing?",
          [
            ["a", "Only physical health"],
            ["b", "Physical, emotional, social and mental health together"],
            ["c", "Only school marks"],
            ["d", "Only popularity"],
          ],
          "b",
          [
            [
              "definition",
              "Wellbeing",
              "Wellbeing includes physical, emotional, social and mental aspects.",
            ],
          ],
          [
            [
              "Wellbeing is broad and connected, not only physical or academic.",
              1,
              "B",
            ],
          ],
          "**(b)** Physical, emotional, social and mental health together",
          ["Reducing wellbeing to one area."],
        ),
        openQ(
          "pyppe-u1-l13-c1-q2",
          "core",
          2,
          "Name two aspects of wellbeing and explain how they connect.",
          [
            [
              "principle",
              "Connected wellbeing",
              "Different wellbeing areas affect each other.",
            ],
          ],
          [
            ["Name one aspect such as sleep or friendship.", 1, "M"],
            ["Explain how it affects mood or energy.", 1, "A"],
          ],
          "Example: good sleep supports mood; friendship supports emotional health.",
          {
            commonErrors: [
              "Listing aspects without connection.",
              "Only naming one aspect.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l13-c1-q3",
          "challenge",
          3,
          "Explain why balance is important for wellbeing.",
          [
            [
              "principle",
              "Balance",
              "Balance prevents overload and supports all wellbeing areas.",
            ],
          ],
          [
            [
              "Too much work or screen time can crowd out rest and relationships.",
              1,
              "M",
            ],
            ["Balance gives energy for learning, play and connection.", 1, "M"],
            ["Conclude that regular balance supports resilience.", 1, "A"],
          ],
          "Balance prevents overload and supports physical, emotional and social health.",
          {
            commonErrors: [
              "Thinking more activity is always better.",
              "Ignoring rest or relationships.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l13-c1-q4",
          "challenge",
          6,
          "Design a daily wellbeing routine for a student.",
          [
            [
              "skill",
              "Routine design",
              "A routine balances sleep, activity, learning, relationships and relaxation.",
            ],
            [
              "context",
              "Student routine",
              "The routine should be realistic and sustainable.",
            ],
          ],
          [
            ["a", "Name two healthy daily habits.", 1, "M"],
            [
              "a",
              "Examples: sleep early, exercise, eat well, talk to friends.",
              1,
              "A",
            ],
            ["b", "Explain how each supports wellbeing.", 1, "M"],
            [
              "b",
              "Sleep restores energy; exercise improves mood; friends support emotions.",
              1,
              "R",
            ],
            [
              "c",
              "Suggest one adjustment if the routine feels too busy.",
              1,
              "M",
            ],
            ["c", "Example: reduce screen time or add quiet time.", 1, "A"],
          ],
          "(a) Sleep/exercise. (b) Sleep restores; exercise improves mood. (c) Reduce screen/quiet time.",
          {
            parts: [
              { label: "a", prompt: "Name two habits.", marks: 2 },
              { label: "b", prompt: "Explain benefits.", marks: 2 },
              { label: "c", prompt: "Suggest adjustment.", marks: 2 },
            ],
            commonErrors: ["Unrealistic routine.", "No link to wellbeing."],
          },
        ),
        mcqQ(
          "pyppe-u1-l13-c1-q5",
          "foundation",
          "Which set best describes wellbeing?",
          [
            ["a", "Physical, emotional, social and mental health together"],
            ["b", "Only physical fitness"],
            ["c", "Only being happy all the time"],
            ["d", "Only good school marks"],
          ],
          "a",
          [
            [
              "definition",
              "Wellbeing",
              "Wellbeing includes physical, emotional, social and mental aspects.",
            ],
          ],
          [["Wellbeing is broad and connected across several areas.", 1, "B"]],
          "**(a)** Physical, emotional, social and mental health together",
          ["Reducing wellbeing to one area."],
        ),
        mcqQ(
          "pyppe-u1-l13-c1-q6",
          "core",
          "How does good sleep support wellbeing?",
          [
            ["a", "It helps mood, energy and the ability to cope"],
            ["b", "It replaces exercise"],
            ["c", "It removes all problems"],
            ["d", "It is only needed by adults"],
          ],
          "a",
          [
            [
              "principle",
              "Sleep and wellbeing",
              "Sleep supports mood, energy and emotional balance.",
            ],
          ],
          [
            [
              "Sleep restores the body and brain, supporting mood and coping.",
              1,
              "B",
            ],
          ],
          "**(a)** It helps mood, energy and the ability to cope",
          ["Thinking sleep is optional or unrelated."],
        ),
        mcqQ(
          "pyppe-u1-l13-c1-q7",
          "foundation",
          "When one part of wellbeing is struggling, what often happens?",
          [
            ["a", "Other parts may also be affected"],
            ["b", "Nothing else changes"],
            ["c", "Everything improves automatically"],
            ["d", "Only marks change"],
          ],
          "a",
          [
            [
              "principle",
              "Connected wellbeing",
              "Wellbeing areas affect each other.",
            ],
          ],
          [
            [
              "Poor sleep can worsen mood; good friendships can support resilience.",
              1,
              "B",
            ],
          ],
          "**(a)** Other parts may also be affected",
          ["Treating wellbeing areas as separate."],
        ),
        mcqQ(
          "pyppe-u1-l13-c1-q8",
          "core",
          "What does 'balance' mean for wellbeing?",
          [
            [
              "a",
              "Giving enough attention to work, play, rest and relationships",
            ],
            ["b", "Doing only one activity all day"],
            ["c", "Working as hard as possible"],
            ["d", "Ignoring rest completely"],
          ],
          "a",
          [
            [
              "definition",
              "Balance",
              "Balance means attention to different parts of life.",
            ],
          ],
          [
            [
              "Balance spreads effort across activities so none is neglected.",
              1,
              "B",
            ],
          ],
          "**(a)** Giving enough attention to work, play, rest and relationships",
          ["Confusing balance with overwork."],
        ),
        mcqQ(
          "pyppe-u1-l13-c1-q9",
          "challenge",
          "Why is checking in on wellbeing regularly useful?",
          [
            ["a", "It spots small problems before they grow"],
            ["b", "It removes the need to rest"],
            ["c", "It guarantees perfect health"],
            ["d", "It only matters at the end of term"],
          ],
          "a",
          [
            [
              "principle",
              "Wellbeing check-ins",
              "Regular reflection identifies needs early.",
            ],
          ],
          [
            [
              "Early noticing allows small adjustments before problems grow.",
              1,
              "B",
            ],
          ],
          "**(a)** It spots small problems before they grow",
          ["Thinking wellbeing needs no monitoring."],
        ),
        mcqQ(
          "pyppe-u1-l13-c1-q10",
          "core",
          "Which is an example of the social part of wellbeing?",
          [
            ["a", "Having supportive friendships"],
            ["b", "Brushing teeth"],
            ["c", "Getting enough sleep"],
            ["d", "Eating vegetables"],
          ],
          "a",
          [
            [
              "definition",
              "Social wellbeing",
              "Relationships and friendships are part of social wellbeing.",
            ],
          ],
          [
            [
              "Friendships relate to social wellbeing; the others are physical habits.",
              1,
              "B",
            ],
          ],
          "**(a)** Having supportive friendships",
          ["Mixing up wellbeing areas."],
        ),
        openQ(
          "pyppe-u1-l13-c1-q11",
          "core",
          2,
          "Name one physical and one emotional aspect of wellbeing, and give an example of each.",
          [
            [
              "definition",
              "Wellbeing aspects",
              "Physical and emotional wellbeing are connected but distinct.",
            ],
          ],
          [
            ["Name a physical aspect such as sleep or exercise.", 1, "M"],
            [
              "Name an emotional aspect such as managing feelings or friendships.",
              1,
              "A",
            ],
          ],
          "Example: physical = sleep; emotional = feeling calm after talking to a friend.",
          { commonErrors: ["Only naming physical aspects.", "No examples."] },
        ),
        openQ(
          "pyppe-u1-l13-c1-q12",
          "core",
          3,
          "Explain how friendships support wellbeing.",
          [
            [
              "principle",
              "Social wellbeing",
              "Friendships provide emotional support and reduce stress.",
            ],
          ],
          [
            [
              "Friends offer comfort and listening when times are hard.",
              1,
              "M",
            ],
            [
              "Feeling connected reduces loneliness and supports resilience.",
              1,
              "M",
            ],
            ["Conclude that relationships are part of wellbeing.", 1, "A"],
          ],
          "Friendships provide support, reduce loneliness and strengthen resilience.",
          {
            commonErrors: [
              "Thinking friendships are only fun.",
              "Ignoring emotional support.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l13-c1-q13",
          "challenge",
          3,
          "A student feels tired and grumpy every afternoon. Suggest two wellbeing explanations and one adjustment.",
          [
            [
              "context",
              "Afternoon slump",
              "Low energy can signal sleep, food or activity imbalance.",
            ],
          ],
          [
            [
              "Possible causes: too little sleep, missing lunch or too much screen time.",
              1,
              "M",
            ],
            [
              "One adjustment: earlier bedtime, healthy snack or movement break.",
              1,
              "M",
            ],
            ["Conclude that small routine changes can improve energy.", 1, "A"],
          ],
          "Causes like poor sleep or skipped meals; adjustment like earlier bedtime or a snack.",
          {
            commonErrors: [
              "No possible causes.",
              "Adjustment unrelated to cause.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l13-c1-q14",
          "challenge",
          6,
          "Design a 'Wellbeing Check-In' for a student.",
          [
            [
              "skill",
              "Wellbeing reflection",
              "Check-ins identify which wellbeing areas need attention.",
            ],
            [
              "context",
              "Weekly check-in",
              "The check-in should cover body, feelings, relationships and learning.",
            ],
          ],
          [
            ["a", "Name two questions to ask in the check-in.", 1, "M"],
            [
              "a",
              "Examples: 'How did I sleep?' or 'Who did I spend time with?'",
              1,
              "A",
            ],
            ["b", "Explain what each question reveals.", 1, "M"],
            [
              "b",
              "Sleep question shows physical needs; friendship question shows social wellbeing.",
              1,
              "R",
            ],
            ["c", "Suggest one action if an area scores low.", 1, "M"],
            [
              "c",
              "Example: if rest is low, plan quiet time or earlier bedtime.",
              1,
              "A",
            ],
          ],
          "(a) Two check-in questions. (b) Reveal physical/social needs. (c) Action for low area.",
          {
            parts: [
              { label: "a", prompt: "Name two questions.", marks: 2 },
              { label: "b", prompt: "Explain what they reveal.", marks: 2 },
              { label: "c", prompt: "Suggest one action.", marks: 2 },
            ],
            commonErrors: [
              "Questions unrelated to wellbeing.",
              "No follow-up action.",
            ],
          },
        ),
        {
          id: "pyppe-u1-l13-c1-q15",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A wellbeing wheel has 4 sections: body, feelings, friends and learning. Sam rates body 4, feelings 3, friends 5 and learning 2. (a) What is the highest rating? (b) How many sections did Sam rate at 3 or above?",
          parts: [
            { label: "a", prompt: "Highest rating given.", marks: 1 },
            {
              label: "b",
              prompt: "Number of sections rated 3 or above.",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 5 },
              { label: "b", answer: 3 },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Reading ratings",
                "Compare the four ratings for the highest and count those meeting the threshold.",
              ],
            ],
            [
              ["a", "The highest rating is 5 (friends).", 1, "M"],
              [
                "b",
                "Body 4, feelings 3 and friends 5 are 3 or above; learning 2 is not, so 3 sections.",
                1,
                "M",
              ],
            ],
            "(a) 5; (b) 3 sections",
            ["Missing that learning's 2 does not count."],
          ),
        },
        {
          id: "pyppe-u1-l13-c1-q16",
          difficulty: "core",
          totalMarks: 2,
          stem: "A student aims for balance across 4 parts of life: sleep, play, study and friends. On Saturday they do 2 hours of play and 1 hour of study. (a) How many hours of activity are listed? (b) If they plan 3 hours of sleep and 1 hour with friends, how many hours are planned in total?",
          parts: [
            {
              label: "a",
              prompt: "Total hours of Saturday activity listed.",
              marks: 1,
            },
            { label: "b", prompt: "Total planned hours.", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 3, unit: "hours" },
              { label: "b", answer: 7, unit: "hours" },
            ],
          },
          markscheme: ms(
            [["method", "Adding hours", "Add the hours given for each part."]],
            [
              ["a", "2 hours play plus 1 hour study gives 3 hours.", 1, "M"],
              [
                "b",
                "3 hours activity plus 3 hours sleep plus 1 hour friends gives 7 hours.",
                1,
                "M",
              ],
            ],
            "(a) 3 hours; (b) 7 hours",
            ["Forgetting to include all four parts."],
          ),
        },
      ],
    },
    {
      id: "pyppe-u1-self-care",
      title: "Self-care strategies",
      skill:
        "Choose self-care activities that support body and mind and know when to seek help.",
      lesson: {
        sections: [
          {
            heading: "Self-care is practical",
            body: "**Self-care** includes sleep, movement, healthy food, hygiene, quiet time, hobbies and talking to trusted people. It is not selfish; it helps us have energy and patience for others. Different people need different strategies.",
          },
          {
            heading: "Knowing when to ask",
            body: "Sometimes self-care is not enough. If feelings stay heavy, if someone is unsafe or if problems feel too big, it is important to talk to a trusted adult, teacher, counsellor or family member. Asking for help is a strength.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pyppe-u1-l13-c2-q1",
          "foundation",
          "Which is a self-care activity?",
          [
            ["a", "Skipping sleep to finish work"],
            ["b", "Taking quiet time to relax"],
            ["c", "Ignoring hunger"],
            ["d", "Isolating yourself always"],
          ],
          "b",
          [
            [
              "definition",
              "Self-care",
              "Self-care supports health through rest, movement, connection and healthy habits.",
            ],
          ],
          [
            [
              "Quiet relaxation supports wellbeing; skipping sleep or isolation does not.",
              1,
              "B",
            ],
          ],
          "**(b)** Taking quiet time to relax",
          ["Choosing habits that harm wellbeing."],
        ),
        openQ(
          "pyppe-u1-l13-c2-q2",
          "core",
          2,
          "Name two self-care activities for the body and two for the mind.",
          [
            [
              "definition",
              "Self-care",
              "Self-care includes physical and mental health activities.",
            ],
          ],
          [
            ["Name body activities such as exercise or sleep.", 1, "M"],
            ["Name mind activities such as reading or talking.", 1, "A"],
          ],
          "Body: exercise, sleep, healthy food. Mind: reading, mindfulness, hobbies, talking.",
          {
            commonErrors: [
              "Only physical or only mental.",
              "Activities that are not self-care.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l13-c2-q3",
          "challenge",
          3,
          "Explain when self-care should include asking for help.",
          [
            [
              "principle",
              "Support seeking",
              "Help is needed when problems are too big, persistent or unsafe.",
            ],
          ],
          [
            [
              "Persistent sadness, fear or unsafe situations may need adult support.",
              1,
              "M",
            ],
            ["Trusted adults can offer guidance and safety.", 1, "M"],
            [
              "Conclude that asking for help is healthy and courageous.",
              1,
              "A",
            ],
          ],
          "When feelings are heavy, problems persist or safety is at risk, asking a trusted adult is essential.",
          {
            commonErrors: [
              "Thinking asking for help is weak.",
              "Waiting too long to seek help.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l13-c2-q4",
          "challenge",
          6,
          "A student feels overwhelmed by homework and activities.",
          [
            [
              "context",
              "Overwhelm scenario",
              "Overwhelm signals a need for prioritising, support and self-care.",
            ],
          ],
          [
            ["a", "Name two signs the student may be overwhelmed.", 1, "M"],
            [
              "a",
              "Examples: tired, anxious, forgetting tasks, losing enjoyment.",
              1,
              "A",
            ],
            ["b", "Suggest two self-care or support actions.", 1, "M"],
            [
              "b",
              "Examples: talk to teacher, prioritise tasks, rest, ask for help.",
              1,
              "R",
            ],
            ["c", "Explain why balance matters here.", 1, "M"],
            [
              "c",
              "Too much load reduces wellbeing; balance restores energy.",
              1,
              "A",
            ],
          ],
          "(a) Tired/anxious. (b) Talk to teacher, prioritise, rest. (c) Balance restores energy.",
          {
            parts: [
              { label: "a", prompt: "Name two signs.", marks: 2 },
              { label: "b", prompt: "Suggest two actions.", marks: 2 },
              { label: "c", prompt: "Explain balance.", marks: 2 },
            ],
            commonErrors: ["Ignoring signs.", "No support or prioritisation."],
          },
        ),
        mcqQ(
          "pyppe-u1-l13-c2-q5",
          "foundation",
          "Which best describes self-care?",
          [
            ["a", "Actions that support physical, emotional and mental health"],
            ["b", "Only doing nice things sometimes"],
            ["c", "Ignoring your own needs"],
            ["d", "Only for adults"],
          ],
          "a",
          [
            [
              "definition",
              "Self-care",
              "Self-care includes rest, movement, connection and healthy habits.",
            ],
          ],
          [["Self-care supports all areas of health regularly.", 1, "B"]],
          "**(a)** Actions that support physical, emotional and mental health",
          ["Thinking self-care is rare or selfish."],
        ),
        mcqQ(
          "pyppe-u1-l13-c2-q6",
          "core",
          "Why is self-care not selfish?",
          [
            ["a", "It gives you energy and patience to help others"],
            ["b", "It means ignoring everyone"],
            ["c", "It only benefits you forever"],
            ["d", "It replaces helping others"],
          ],
          "a",
          [
            [
              "principle",
              "Self-care purpose",
              "Rested, healthy people can better support themselves and others.",
            ],
          ],
          [["Self-care recharges you so you can care for others too.", 1, "B"]],
          "**(a)** It gives you energy and patience to help others",
          ["Confusing self-care with selfishness."],
        ),
        mcqQ(
          "pyppe-u1-l13-c2-q7",
          "foundation",
          "Which is a self-care routine for the body?",
          [
            ["a", "Regular exercise and enough sleep"],
            ["b", "Skipping meals"],
            ["c", "Staying up all night"],
            ["d", "Never moving"],
          ],
          "a",
          [
            [
              "definition",
              "Physical self-care",
              "Exercise and sleep support body health.",
            ],
          ],
          [
            [
              "Movement and rest are foundations of physical self-care.",
              1,
              "B",
            ],
          ],
          "**(a)** Regular exercise and enough sleep",
          ["Choosing habits that harm the body."],
        ),
        mcqQ(
          "pyppe-u1-l13-c2-q8",
          "core",
          "When should self-care include asking for help?",
          [
            [
              "a",
              "When feelings stay heavy, problems persist or safety is at risk",
            ],
            ["b", "Never, self-care is enough"],
            ["c", "Only for physical injuries"],
            ["d", "Only when everyone notices"],
          ],
          "a",
          [
            [
              "principle",
              "Support seeking",
              "Help is needed when problems are too big, persistent or unsafe.",
            ],
          ],
          [
            [
              "Persistent or unsafe problems need trusted adult support.",
              1,
              "B",
            ],
          ],
          "**(a)** When feelings stay heavy, problems persist or safety is at risk",
          ["Thinking help is never needed or only for injuries."],
        ),
        mcqQ(
          "pyppe-u1-l13-c2-q9",
          "challenge",
          "Why is asking for help a strength, not a weakness?",
          [
            ["a", "It shows courage and connects you to support"],
            ["b", "It means you cannot cope alone"],
            ["c", "It is only for emergencies"],
            ["d", "It shows you are careless"],
          ],
          "a",
          [
            [
              "principle",
              "Help seeking",
              "Asking for help is responsible and protects wellbeing.",
            ],
          ],
          [
            [
              "Seeking help takes courage and leads to better outcomes.",
              1,
              "B",
            ],
          ],
          "**(a)** It shows courage and connects you to support",
          ["Stigmatising help-seeking."],
        ),
        mcqQ(
          "pyppe-u1-l13-c2-q10",
          "core",
          "Which is a self-care activity for the mind?",
          [
            ["a", "Reading, mindfulness or talking to a trusted friend"],
            ["b", "Skipping sleep"],
            ["c", "Avoiding all people"],
            ["d", "Eating only sweets"],
          ],
          "a",
          [
            [
              "definition",
              "Mental self-care",
              "Calming and connecting activities support mental health.",
            ],
          ],
          [
            [
              "Reading, mindfulness and trusted talk support mental wellbeing.",
              1,
              "B",
            ],
          ],
          "**(a)** Reading, mindfulness or talking to a trusted friend",
          ["Choosing activities that harm mental health."],
        ),
        mcqQ(
          "pyppe-u1-l13-c2-q11",
          "foundation",
          "Who can be part of a student's support network?",
          [
            ["a", "Parents, teachers, counsellors and trusted friends"],
            ["b", "Only strangers"],
            ["c", "No one, ever"],
            ["d", "Only teachers"],
          ],
          "a",
          [
            [
              "definition",
              "Support network",
              "Support networks include family, teachers and trusted people.",
            ],
          ],
          [["Many trusted people can form a support network.", 1, "B"]],
          "**(a)** Parents, teachers, counsellors and trusted friends",
          ["Limiting or misidentifying support."],
        ),
        openQ(
          "pyppe-u1-l13-c2-q12",
          "core",
          2,
          "Name one self-care activity for the body and one for the mind, and say when you would use each.",
          [
            [
              "definition",
              "Self-care variety",
              "Different activities support different parts of health.",
            ],
          ],
          [
            [
              "Name a body activity such as exercise and a mind activity such as reading.",
              1,
              "M",
            ],
            [
              "Explain when each helps, such as daily routine or feeling stressed.",
              1,
              "A",
            ],
          ],
          "Example: exercise after school for energy; quiet reading when feeling overwhelmed.",
          {
            commonErrors: [
              "Only physical or only mental.",
              "No timing or reason.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l13-c2-q13",
          "core",
          3,
          "Explain why different people need different self-care strategies.",
          [
            [
              "principle",
              "Individual self-care",
              "Preferences, situations and bodies differ, so strategies vary.",
            ],
          ],
          [
            ["What recharges one person may not work for another.", 1, "M"],
            [
              "Different situations, ages and abilities need different approaches.",
              1,
              "M",
            ],
            ["Conclude that trying strategies helps find what works.", 1, "A"],
          ],
          "People differ in preferences and needs, so self-care strategies should be personalised.",
          {
            commonErrors: [
              "One strategy fits all assumption.",
              "Not trying options.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l13-c2-q14",
          "challenge",
          4,
          "A student says, 'I don't need self-care; I am fine.' But they have been sleeping poorly for two weeks.",
          [
            [
              "context",
              "Ignoring needs",
              "Persistent low sleep is a warning sign even if the student feels okay.",
            ],
            [
              "principle",
              "Self-care awareness",
              "Noticing and responding to needs is part of self-care.",
            ],
          ],
          [
            ["a", "Name two reasons self-care is still needed.", 1, "M"],
            [
              "a",
              "Examples: poor sleep affects mood and focus; small issues can grow.",
              1,
              "A",
            ],
            ["b", "Suggest one self-care action to try.", 1, "M"],
            [
              "b",
              "Example: set an earlier bedtime or talk to a trusted adult.",
              1,
              "R",
            ],
          ],
          "(a) Sleep affects mood/focus; issues can grow. (b) Earlier bedtime or talk to adult.",
          {
            parts: [
              { label: "a", prompt: "Name two reasons.", marks: 2 },
              { label: "b", prompt: "Suggest one action.", marks: 2 },
            ],
            commonErrors: [
              "Agreeing self-care is unneeded.",
              "No concrete action.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l13-c2-q15",
          "challenge",
          6,
          "Create a personal self-care plan for a stressful week.",
          [
            [
              "skill",
              "Self-care planning",
              "A plan balances rest, movement, connection and calm activities.",
            ],
            [
              "context",
              "Stressful week",
              "The plan should be realistic and include when to seek help.",
            ],
          ],
          [
            ["a", "Name two self-care activities to include.", 1, "M"],
            [
              "a",
              "Examples: short walks, quiet time, calling a friend.",
              1,
              "A",
            ],
            ["b", "Explain how each activity helps during stress.", 1, "M"],
            [
              "b",
              "Walking releases tension; quiet time restores calm.",
              1,
              "R",
            ],
            ["c", "Name one sign that means you should ask for help.", 1, "M"],
            [
              "c",
              "Example: feelings stay heavy for days or you feel unsafe.",
              1,
              "A",
            ],
          ],
          "(a) Two activities. (b) Reduce stress/restore calm. (c) Heavy persistent feelings or unsafe.",
          {
            parts: [
              { label: "a", prompt: "Name two activities.", marks: 2 },
              { label: "b", prompt: "Explain benefits.", marks: 2 },
              { label: "c", prompt: "Name a help-seeking sign.", marks: 2 },
            ],
            commonErrors: [
              "Activities unrelated to stress.",
              "No help-seeking sign.",
            ],
          },
        ),
        {
          id: "pyppe-u1-l13-c2-q16",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A student plans self-care: 30 minutes of exercise and 20 minutes of quiet time each day. (a) How many minutes of self-care is planned? (b) How many minutes are planned over 2 days?",
          parts: [
            {
              label: "a",
              prompt: "Total self-care minutes per day.",
              marks: 1,
            },
            { label: "b", prompt: "Total minutes over 2 days.", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 50, unit: "minutes" },
              { label: "b", answer: 100, unit: "minutes" },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Adding and doubling",
                "Add daily minutes, then double for two days.",
              ],
            ],
            [
              [
                "a",
                "30 minutes exercise plus 20 minutes quiet time gives 50 minutes.",
                1,
                "M",
              ],
              [
                "b",
                "50 minutes per day over 2 days gives 100 minutes.",
                1,
                "M",
              ],
            ],
            "(a) 50 minutes; (b) 100 minutes",
            ["Forgetting to add both activities or forgetting the doubling."],
          ),
        },
      ],
    },
  ],
};

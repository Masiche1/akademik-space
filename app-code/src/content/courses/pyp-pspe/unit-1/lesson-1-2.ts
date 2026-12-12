import type { Lesson } from "../../../types.ts";
import { mcqQ, ms, openQ } from "../helpers.ts";

export const lesson12: Lesson = {
  id: "pyppe-u1-lesson-1-2",
  code: "1-2",
  title: "Relationships and Intercultural Understanding",
  goal: "I CAN build respectful relationships, communicate clearly and appreciate cultural differences.",
  standards: [
    "PYP PSPE: Interactions",
    "PYP transdisciplinary theme: Who We Are",
    "PYP transdisciplinary theme: Sharing the Planet",
  ],
  vocabulary: [
    {
      term: "Relationship",
      definition: "A connection between people built through interaction.",
    },
    { term: "Empathy", definition: "Understanding how another person feels." },
    {
      term: "Communication",
      definition: "Sharing thoughts, feelings and information clearly.",
    },
    {
      term: "Intercultural understanding",
      definition: "Learning about and respecting different cultures.",
    },
    {
      term: "Boundary",
      definition: "A personal limit about what feels safe or comfortable.",
    },
    {
      term: "Respect",
      definition: "Treating others with care and valuing their dignity.",
    },
  ],
  concepts: [
    {
      id: "pyppe-u1-relationships",
      title: "Respectful relationships",
      skill:
        "Build positive relationships through empathy, clear communication and respect for boundaries.",
      lesson: {
        sections: [
          {
            heading: "Relationships need care",
            body: "Friendships and family bonds grow through listening, kindness and honesty. **Empathy** helps us imagine how others feel. Clear communication prevents misunderstandings, while respect for boundaries keeps relationships safe.",
          },
          {
            heading: "Disagreements are normal",
            body: "People will disagree sometimes. Healthy relationships allow calm discussion, apology and repair. Respect means listening even when we disagree and choosing words that do not hurt or control others.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pyppe-u1-l12-c1-q1",
          "foundation",
          "What helps build a positive relationship?",
          [
            ["a", "Listening and kindness"],
            ["b", "Ignoring others"],
            ["c", "Always winning arguments"],
            ["d", "Breaking promises"],
          ],
          "a",
          [
            [
              "principle",
              "Relationship skills",
              "Listening, kindness and honesty build trust.",
            ],
          ],
          [["Listening and kindness create trust and connection.", 1, "B"]],
          "**(a)** Listening and kindness",
          ["Choosing behaviours that damage trust."],
        ),
        openQ(
          "pyppe-u1-l12-c1-q2",
          "core",
          2,
          "Name two ways to show respect for someone's boundaries.",
          [
            [
              "definition",
              "Boundaries",
              "Boundaries are personal limits; respecting them means asking and listening.",
            ],
          ],
          [
            ["Ask before touching or sharing personal space.", 1, "M"],
            ["Accept when someone says no or needs space.", 1, "A"],
          ],
          "Examples: ask consent, do not force hugs, respect 'no', give space when needed.",
          {
            commonErrors: [
              "Ignoring 'no'.",
              "Assuming boundaries are the same for everyone.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l12-c1-q3",
          "challenge",
          3,
          "Explain why empathy improves relationships.",
          [
            [
              "principle",
              "Empathy",
              "Understanding others' feelings helps choose kind and fair responses.",
            ],
          ],
          [
            ["Empathy helps us notice how our words affect others.", 1, "M"],
            ["It supports apology, support and conflict repair.", 1, "M"],
            ["Conclude that empathy builds trust.", 1, "A"],
          ],
          "Empathy helps us respond kindly, repair misunderstandings and build trust.",
          {
            commonErrors: [
              "Thinking empathy means agreeing always.",
              "Ignoring others' feelings.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l12-c1-q4",
          "challenge",
          6,
          "Two friends argue over a game and stop speaking.",
          [
            [
              "context",
              "Friendship conflict",
              "Conflict can be repaired with calm communication and empathy.",
            ],
          ],
          [
            ["a", "Name two feelings each friend might have.", 1, "M"],
            [
              "a",
              "Examples: anger, hurt, embarrassment, wanting to win.",
              1,
              "A",
            ],
            ["b", "Suggest two steps to repair the friendship.", 1, "M"],
            [
              "b",
              "Examples: calm talk, listen, apologise, agree on rules.",
              1,
              "R",
            ],
            ["c", "Explain why listening matters in the repair.", 1, "M"],
            [
              "c",
              "Listening helps each person feel heard and understand the other's view.",
              1,
              "A",
            ],
          ],
          "(a) Anger/hurt. (b) Calm talk, listen, apologise. (c) Listening helps understanding and repair.",
          {
            parts: [
              { label: "a", prompt: "Name two possible feelings.", marks: 2 },
              { label: "b", prompt: "Suggest two repair steps.", marks: 2 },
              { label: "c", prompt: "Explain listening value.", marks: 2 },
            ],
            commonErrors: ["Blaming only one friend.", "No repair attempt."],
          },
        ),
        mcqQ(
          "pyppe-u1-l12-c1-q5",
          "foundation",
          "Which behaviour helps build trust in a friendship?",
          [
            ["a", "Keeping promises and listening"],
            ["b", "Sharing secrets without permission"],
            ["c", "Laughing at a friend's mistake"],
            ["d", "Ignoring a friend when they are upset"],
          ],
          "a",
          [
            [
              "principle",
              "Relationship skills",
              "Listening, kindness and honesty build trust.",
            ],
          ],
          [["Promises and listening show reliability and care.", 1, "B"]],
          "**(a)** Keeping promises and listening",
          ["Choosing behaviours that break trust."],
        ),
        mcqQ(
          "pyppe-u1-l12-c1-q6",
          "core",
          "Respecting a boundary means...",
          [
            ["a", "Accepting when someone says no or needs space"],
            ["b", "Forcing a hug"],
            ["c", "Touching someone without asking"],
            ["d", "Ignoring personal space"],
          ],
          "a",
          [
            [
              "definition",
              "Boundaries",
              "Boundaries are personal limits; respecting them means asking and listening.",
            ],
          ],
          [["Respect means honouring 'no' and personal space.", 1, "B"]],
          "**(a)** Accepting when someone says no or needs space",
          ["Ignoring boundaries or personal limits."],
        ),
        mcqQ(
          "pyppe-u1-l12-c1-q7",
          "foundation",
          "Empathy is...",
          [
            ["a", "Understanding how another person feels"],
            ["b", "Agreeing with everyone"],
            ["c", "Copying someone's actions"],
            ["d", "Feeling sorry for yourself"],
          ],
          "a",
          [
            [
              "definition",
              "Empathy",
              "Empathy is understanding how another person feels.",
            ],
          ],
          [
            [
              "Empathy is about others' feelings, not agreement or copying.",
              1,
              "B",
            ],
          ],
          "**(a)** Understanding how another person feels",
          ["Confusing empathy with agreement."],
        ),
        mcqQ(
          "pyppe-u1-l12-c1-q8",
          "core",
          "What is a good first step when two friends disagree?",
          [
            ["a", "Calmly listen to each other's point of view"],
            ["b", "Stop talking forever"],
            ["c", "Blame whoever spoke last"],
            ["d", "Get an adult to choose for them"],
          ],
          "a",
          [
            [
              "principle",
              "Conflict repair",
              "Calm communication and listening help resolve disagreements.",
            ],
          ],
          [
            [
              "Listening calmly helps each person feel heard and find a solution.",
              1,
              "B",
            ],
          ],
          "**(a)** Calmly listen to each other's point of view",
          ["Choosing avoidance or blame."],
        ),
        mcqQ(
          "pyppe-u1-l12-c1-q9",
          "challenge",
          "Why is apologising only part of repairing a relationship?",
          [
            ["a", "Actions to fix the harm matter as much as words"],
            ["b", "Apologies never matter"],
            ["c", "One person must always apologise"],
            ["d", "Forgetting is enough"],
          ],
          "a",
          [
            [
              "principle",
              "Repair",
              "Repair combines honest apology with actions that fix harm.",
            ],
          ],
          [
            [
              "Words plus actions rebuild trust; words alone may not fix harm.",
              1,
              "B",
            ],
          ],
          "**(a)** Actions to fix the harm matter as much as words",
          ["Thinking an apology alone repairs everything."],
        ),
        mcqQ(
          "pyppe-u1-l12-c1-q10",
          "core",
          "Clear communication helps relationships by...",
          [
            ["a", "Preventing misunderstandings and showing care"],
            ["b", "Always winning arguments"],
            ["c", "Making others guess"],
            ["d", "Avoiding honest talk"],
          ],
          "a",
          [
            [
              "definition",
              "Communication",
              "Clear communication shares thoughts and feelings honestly.",
            ],
          ],
          [
            [
              "Clear, honest talk prevents confusion and builds connection.",
              1,
              "B",
            ],
          ],
          "**(a)** Preventing misunderstandings and showing care",
          ["Confusing communication with winning."],
        ),
        mcqQ(
          "pyppe-u1-l12-c1-q11",
          "foundation",
          "Which is a respectful way to greet someone?",
          [
            ["a", "Say hello and use their name"],
            ["b", "Ignore them completely"],
            ["c", "Make fun of their clothes"],
            ["d", "Push past them"],
          ],
          "a",
          [
            [
              "principle",
              "Respectful interaction",
              "Respectful greetings acknowledge others' dignity.",
            ],
          ],
          [["Using a name and greeting shows respect and inclusion.", 1, "B"]],
          "**(a)** Say hello and use their name",
          ["Choosing disrespectful or excluding actions."],
        ),
        openQ(
          "pyppe-u1-l12-c1-q12",
          "core",
          2,
          "Name two ways to show respect for a friend's feelings.",
          [
            [
              "principle",
              "Respect for feelings",
              "Respect involves listening and choosing kind words.",
            ],
          ],
          [
            ["Listen without interrupting when they speak.", 1, "M"],
            ["Choose kind words and avoid hurtful jokes.", 1, "A"],
          ],
          "Example: listen fully; avoid teasing about sensitive topics.",
          {
            commonErrors: [
              "Only naming politeness rules.",
              "Ignoring listening.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l12-c1-q13",
          "core",
          3,
          "Explain why listening matters more than winning an argument.",
          [
            [
              "principle",
              "Listening over winning",
              "Understanding others preserves relationships better than victory.",
            ],
          ],
          [
            ["Winning can leave the other person feeling unheard.", 1, "M"],
            ["Listening helps find solutions both can accept.", 1, "M"],
            [
              "Conclude that relationships matter more than being right.",
              1,
              "A",
            ],
          ],
          "Listening preserves relationships and finds fair solutions; winning alone can damage trust.",
          {
            commonErrors: [
              "Valuing winning above the relationship.",
              "Not hearing the other view.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l12-c1-q14",
          "challenge",
          4,
          "A friend shares a secret and asks you not to tell anyone. Later, you accidentally tell someone else.",
          [
            [
              "context",
              "Broken trust",
              "Breaking a confidence damages trust; honesty and repair can help.",
            ],
            [
              "principle",
              "Trust and repair",
              "Admitting the mistake and apologising is the first repair step.",
            ],
          ],
          [
            ["a", "Name two ways this could hurt the friendship.", 1, "M"],
            [
              "a",
              "Examples: broken trust, embarrassment, feeling unsafe sharing.",
              1,
              "A",
            ],
            ["b", "Suggest one way to repair the damage.", 1, "M"],
            ["b", "Example: honestly admit the mistake and apologise.", 1, "R"],
          ],
          "(a) Broken trust/embarrassment. (b) Admit honestly and apologise.",
          {
            parts: [
              { label: "a", prompt: "Name two harms.", marks: 2 },
              { label: "b", prompt: "Suggest one repair.", marks: 2 },
            ],
            commonErrors: [
              "Denying it happened.",
              "Blaming the friend for sharing.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l12-c1-q15",
          "challenge",
          6,
          "Plan how a class could welcome a new student.",
          [
            [
              "skill",
              "Welcoming others",
              "Welcoming actions build belonging and friendships.",
            ],
            [
              "context",
              "New student",
              "The plan should be kind, practical and inclusive.",
            ],
          ],
          [
            ["a", "Name two welcoming actions.", 1, "M"],
            [
              "a",
              "Examples: greet them, show around, invite them to join games.",
              1,
              "A",
            ],
            ["b", "Explain how each action helps the new student.", 1, "M"],
            [
              "b",
              "Greetings reduce loneliness; showing around builds confidence.",
              1,
              "R",
            ],
            ["c", "Suggest one ongoing way to include them.", 1, "M"],
            ["c", "Example: buddy system or regular check-ins.", 1, "A"],
          ],
          "(a) Greet/show around. (b) Reduces loneliness/builds confidence. (c) Buddy or check-ins.",
          {
            parts: [
              { label: "a", prompt: "Name two actions.", marks: 2 },
              { label: "b", prompt: "Explain benefits.", marks: 2 },
              { label: "c", prompt: "Suggest ongoing inclusion.", marks: 2 },
            ],
            commonErrors: [
              "One-off welcome only.",
              "No explanation of benefit.",
            ],
          },
        ),
        {
          id: "pyppe-u1-l12-c1-q16",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A class agrees on 4 friendship rules. 2 more rules are added at a class meeting. (a) How many rules are there now? (b) If 1 rule is later removed, how many remain?",
          parts: [
            { label: "a", prompt: "Total rules after the meeting.", marks: 1 },
            {
              label: "b",
              prompt: "Rules remaining after one is removed.",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 6 },
              { label: "b", answer: 5 },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Counting rules",
                "Add new rules, then subtract the removed one.",
              ],
            ],
            [
              ["a", "4 original rules plus 2 added gives 6 rules.", 1, "M"],
              ["b", "6 minus 1 removed gives 5 rules remaining.", 1, "M"],
            ],
            "(a) 6 rules; (b) 5 rules",
            ["Forgetting the first addition or second subtraction."],
          ),
        },
      ],
    },
    {
      id: "pyppe-u1-intercultural",
      title: "Intercultural understanding",
      skill:
        "Appreciate cultural differences, avoid stereotypes and communicate respectfully across cultures.",
      lesson: {
        sections: [
          {
            heading: "Cultures shape us differently",
            body: "People from different cultures may have different foods, languages, celebrations, gestures and beliefs. These differences are part of identity. Intercultural understanding means learning respectfully rather than assuming everyone is the same.",
          },
          {
            heading: "Avoid stereotypes",
            body: "A **stereotype** is an oversimplified idea about a group. It can be unfair and hurtful. Instead of guessing, we ask questions, listen and treat each person as an individual with their own experiences.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pyppe-u1-l12-c2-q1",
          "foundation",
          "What is a stereotype?",
          [
            ["a", "A detailed true fact about everyone"],
            ["b", "An oversimplified idea about a group"],
            ["c", "A personal preference"],
            ["d", "A cultural celebration"],
          ],
          "b",
          [
            [
              "definition",
              "Stereotype",
              "A stereotype is an oversimplified and often unfair idea about a group.",
            ],
          ],
          [
            [
              "Stereotypes reduce groups to simple labels; they are not reliable facts.",
              1,
              "B",
            ],
          ],
          "**(b)** An oversimplified idea about a group",
          ["Thinking stereotypes are accurate or harmless."],
        ),
        openQ(
          "pyppe-u1-l12-c2-q2",
          "core",
          2,
          "Name two ways to show intercultural respect.",
          [
            [
              "principle",
              "Intercultural respect",
              "Respect involves learning, listening and avoiding assumptions.",
            ],
          ],
          [
            ["Ask respectful questions or learn about traditions.", 1, "M"],
            ["Avoid mocking customs or using stereotypes.", 1, "A"],
          ],
          "Examples: learn greetings, ask about celebrations, listen, avoid jokes about culture.",
          {
            commonErrors: [
              "Copying without understanding.",
              "Using stereotypes as facts.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l12-c2-q3",
          "challenge",
          3,
          "Explain why stereotypes can harm intercultural relationships.",
          [
            [
              "principle",
              "Stereotype harm",
              "Stereotypes ignore individual differences and can create prejudice.",
            ],
          ],
          [
            ["They treat diverse people as identical.", 1, "M"],
            ["They can lead to unfair treatment or exclusion.", 1, "M"],
            [
              "Conclude that accurate, individual understanding is better.",
              1,
              "A",
            ],
          ],
          "Stereotypes ignore individual differences and can cause unfair treatment, hurting relationships.",
          {
            commonErrors: [
              "Saying stereotypes are always true.",
              "Ignoring emotional harm.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l12-c2-q4",
          "challenge",
          6,
          "A new student speaks a different language at home.",
          [
            [
              "context",
              "Intercultural scenario",
              "The class can support belonging while respecting identity.",
            ],
          ],
          [
            ["a", "Name two respectful actions classmates could take.", 1, "M"],
            [
              "a",
              "Examples: learn name pronunciation, invite sharing, use translation tools.",
              1,
              "A",
            ],
            ["b", "Explain why forcing English-only may be unhelpful.", 1, "M"],
            [
              "b",
              "Home language is part of identity and may carry family bonds.",
              1,
              "R",
            ],
            ["c", "Suggest one classroom support.", 1, "M"],
            [
              "c",
              "Example: peer buddy, visual instructions or multilingual labels.",
              1,
              "A",
            ],
          ],
          "(a) Learn name, invite sharing. (b) Home language is identity. (c) Buddy/visual support.",
          {
            parts: [
              { label: "a", prompt: "Name two respectful actions.", marks: 2 },
              { label: "b", prompt: "Explain English-only issue.", marks: 2 },
              { label: "c", prompt: "Suggest one support.", marks: 2 },
            ],
            commonErrors: [
              "Forcing assimilation.",
              "Ignoring family language.",
            ],
          },
        ),
        mcqQ(
          "pyppe-u1-l12-c2-q5",
          "foundation",
          "Intercultural understanding means...",
          [
            ["a", "Learning about and respecting different cultures"],
            ["b", "Assuming everyone is the same"],
            ["c", "Copying other cultures exactly"],
            ["d", "Avoiding all differences"],
          ],
          "a",
          [
            [
              "definition",
              "Intercultural understanding",
              "It means learning about and respecting different cultures.",
            ],
          ],
          [
            [
              "Respectful learning about differences, not assuming sameness.",
              1,
              "B",
            ],
          ],
          "**(a)** Learning about and respecting different cultures",
          ["Confusing understanding with assimilation."],
        ),
        mcqQ(
          "pyppe-u1-l12-c2-q6",
          "core",
          "Which is a respectful way to learn about a classmate's culture?",
          [
            ["a", "Ask a respectful question or listen to their sharing"],
            ["b", "Guess based on stereotypes"],
            ["c", "Mock their customs"],
            ["d", "Ignore their traditions"],
          ],
          "a",
          [
            [
              "principle",
              "Intercultural respect",
              "Respect involves learning, listening and avoiding assumptions.",
            ],
          ],
          [
            [
              "Asking and listening shows genuine interest without assumptions.",
              1,
              "B",
            ],
          ],
          "**(a)** Ask a respectful question or listen to their sharing",
          ["Choosing stereotyping or disrespect."],
        ),
        mcqQ(
          "pyppe-u1-l12-c2-q7",
          "foundation",
          "Different cultures may have different...",
          [
            ["a", "Foods, languages, celebrations and beliefs"],
            ["b", "Only identical habits"],
            ["c", "No traditions at all"],
            ["d", "The same celebrations only"],
          ],
          "a",
          [
            [
              "context",
              "Cultural differences",
              "Cultures differ in foods, languages, celebrations, gestures and beliefs.",
            ],
          ],
          [["These differences are normal and part of identity.", 1, "B"]],
          "**(a)** Foods, languages, celebrations and beliefs",
          ["Assuming cultures are identical."],
        ),
        mcqQ(
          "pyppe-u1-l12-c2-q8",
          "core",
          "Why is it better to treat each person as an individual?",
          [
            [
              "a",
              "Each person has their own experiences, even within a culture",
            ],
            ["b", "Stereotypes are always accurate"],
            ["c", "Groups have no differences"],
            ["d", "Individuals cannot share traditions"],
          ],
          "a",
          [
            [
              "principle",
              "Individuality",
              "People within a group differ; treating individuals avoids unfair labels.",
            ],
          ],
          [["Individual treatment avoids unfair generalisations.", 1, "B"]],
          "**(a)** Each person has their own experiences, even within a culture",
          ["Believing stereotypes describe everyone."],
        ),
        mcqQ(
          "pyppe-u1-l12-c2-q9",
          "challenge",
          "Why can stereotypes hurt intercultural friendships?",
          [
            [
              "a",
              "They ignore individual differences and can cause unfair treatment",
            ],
            ["b", "They are always friendly"],
            ["c", "They help people connect faster"],
            ["d", "They only affect adults"],
          ],
          "a",
          [
            [
              "principle",
              "Stereotype harm",
              "Stereotypes ignore individual differences and can create prejudice.",
            ],
          ],
          [["Unfair labels damage trust and respect between people.", 1, "B"]],
          "**(a)** They ignore individual differences and can cause unfair treatment",
          ["Thinking stereotypes are harmless."],
        ),
        mcqQ(
          "pyppe-u1-l12-c2-q10",
          "core",
          "A good way to avoid cultural misunderstanding is to...",
          [
            ["a", "Ask questions respectfully and listen carefully"],
            ["b", "Assume your way is normal"],
            ["c", "Laugh at differences"],
            ["d", "Refuse to learn names"],
          ],
          "a",
          [
            [
              "technique",
              "Respectful curiosity",
              "Asking and listening prevents assumptions and shows respect.",
            ],
          ],
          [["Questions and listening build accurate understanding.", 1, "B"]],
          "**(a)** Ask questions respectfully and listen carefully",
          ["Choosing assumption over curiosity."],
        ),
        openQ(
          "pyppe-u1-l12-c2-q11",
          "core",
          2,
          "Name two cultural differences that are normal and respectful to celebrate.",
          [
            [
              "context",
              "Cultural diversity",
              "Foods, languages, celebrations and traditions vary between cultures.",
            ],
          ],
          [
            ["Name one difference such as a festival or food.", 1, "M"],
            ["Explain why celebrating it respectfully matters.", 1, "A"],
          ],
          "Example: different New Year celebrations; respecting them honours identity.",
          {
            commonErrors: [
              "Mocking differences.",
              "Only naming without respect.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l12-c2-q12",
          "core",
          3,
          "Explain why 'everyone in a culture is the same' is not true.",
          [
            [
              "principle",
              "Individual differences",
              "People within any group have different experiences, beliefs and personalities.",
            ],
          ],
          [
            ["Each person has unique experiences and personality.", 1, "M"],
            ["Shared culture does not remove individual differences.", 1, "M"],
            [
              "Conclude that knowing individuals avoids unfair assumptions.",
              1,
              "A",
            ],
          ],
          "People within a culture differ individually, so treating each person as unique avoids unfair assumptions.",
          {
            commonErrors: [
              "Agreeing with the statement.",
              "Ignoring individual experience.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l12-c2-q13",
          "challenge",
          4,
          "A classmate's family celebrates a holiday you have never heard of. A friend says, 'That's weird.'",
          [
            [
              "context",
              "Cultural celebration",
              "Unknown traditions are normal; curiosity beats judgement.",
            ],
            [
              "principle",
              "Intercultural respect",
              "Respect means learning about traditions without mocking them.",
            ],
          ],
          [
            ["a", "Name two reasons calling it 'weird' could hurt.", 1, "M"],
            [
              "a",
              "Examples: makes the family feel disrespected; shuts down learning.",
              1,
              "A",
            ],
            ["b", "Suggest one respectful response.", 1, "M"],
            [
              "b",
              "Example: ask a kind question or say you'd like to learn about it.",
              1,
              "R",
            ],
          ],
          "(a) Disrespect/shuts down learning. (b) Ask respectfully or express interest.",
          {
            parts: [
              { label: "a", prompt: "Name two harms.", marks: 2 },
              { label: "b", prompt: "Suggest one response.", marks: 2 },
            ],
            commonErrors: [
              "Defending the 'weird' comment.",
              "No respectful alternative.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l12-c2-q14",
          "challenge",
          6,
          "Your class is planning a 'Culture Share' day.",
          [
            [
              "skill",
              "Intercultural event planning",
              "Sharing cultures respectfully builds understanding and belonging.",
            ],
            [
              "context",
              "Culture Share day",
              "The event should celebrate differences without stereotypes.",
            ],
          ],
          [
            ["a", "Suggest two activities for the day.", 1, "M"],
            [
              "a",
              "Examples: food tasting, music, stories from families.",
              1,
              "A",
            ],
            [
              "b",
              "Explain how to avoid stereotypes in the activities.",
              1,
              "M",
            ],
            [
              "b",
              "Let families share their own traditions rather than guessing.",
              1,
              "R",
            ],
            ["c", "Name one way the event builds belonging.", 1, "M"],
            [
              "c",
              "Example: everyone sees their culture valued in class.",
              1,
              "A",
            ],
          ],
          "(a) Food/music/stories. (b) Let families share real traditions. (c) Everyone's culture valued.",
          {
            parts: [
              { label: "a", prompt: "Suggest two activities.", marks: 2 },
              { label: "b", prompt: "Avoid stereotypes.", marks: 2 },
              { label: "c", prompt: "Explain belonging.", marks: 2 },
            ],
            commonErrors: [
              "Activities based on guesses.",
              "Only majority culture featured.",
            ],
          },
        ),
        {
          id: "pyppe-u1-l12-c2-q15",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A class has students from 4 different cultural backgrounds. (a) How many cultural backgrounds are represented? (b) If 2 students share each background equally, how many students are in the class?",
          parts: [
            { label: "a", prompt: "Number of cultural backgrounds.", marks: 1 },
            { label: "b", prompt: "Total number of students.", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 4 },
              { label: "b", answer: 8 },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Reading and multiplying",
                "The backgrounds are given; multiply by students per group.",
              ],
            ],
            [
              ["a", "The class has 4 different cultural backgrounds.", 1, "M"],
              [
                "b",
                "4 backgrounds with 2 students each gives 8 students.",
                1,
                "M",
              ],
            ],
            "(a) 4 backgrounds; (b) 8 students",
            ["Adding instead of multiplying for part b."],
          ),
        },
        {
          id: "pyppe-u1-l12-c2-q16",
          difficulty: "core",
          totalMarks: 2,
          stem: "A 'Respectful Questions' poster lists 3 rules. The class adds 2 more rules. (a) How many rules are on the poster now? (b) If each student learns 4 rules, how many rule-learnings does a group of 3 students make?",
          parts: [
            { label: "a", prompt: "Total rules after adding.", marks: 1 },
            { label: "b", prompt: "Rule-learnings by 3 students.", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 5 },
              { label: "b", answer: 12 },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Addition and multiplication",
                "Add rules; multiply rules by number of students.",
              ],
            ],
            [
              ["a", "3 plus 2 added rules gives 5 rules.", 1, "M"],
              ["b", "4 rules by 3 students gives 12 rule-learnings.", 1, "M"],
            ],
            "(a) 5 rules; (b) 12 rule-learnings",
            ["Multiplying by the wrong number of students."],
          ),
        },
      ],
    },
  ],
};

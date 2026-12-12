import type { Lesson } from "../../../types.ts";
import { mcqQ, ms, openQ } from "../helpers.ts";

export const lesson11: Lesson = {
  id: "pyppe-u1-lesson-1-1",
  code: "1-1",
  title: "Self-Awareness and Emotions",
  goal: "I CAN recognise my strengths and feelings, name emotions and use simple strategies to manage them.",
  standards: [
    "PYP PSPE: Identity",
    "PYP PSPE: Wellness",
    "PYP transdisciplinary theme: Who We Are",
    "PYP approaches to learning: Self-management",
  ],
  vocabulary: [
    {
      term: "Self-awareness",
      definition: "Knowing your feelings, strengths, needs and values.",
    },
    {
      term: "Emotion",
      definition: "A feeling such as happy, sad, angry, worried or excited.",
    },
    {
      term: "Strength",
      definition: "Something you are good at or a quality that helps you.",
    },
    { term: "Trigger", definition: "Something that causes a strong feeling." },
    {
      term: "Self-regulation",
      definition: "Managing feelings and actions in a healthy way.",
    },
    {
      term: "Coping strategy",
      definition: "A way of dealing with difficult feelings or situations.",
    },
  ],
  concepts: [
    {
      id: "pyppe-u1-self-awareness",
      title: "Knowing myself",
      skill:
        "Identify personal strengths, values and needs and explain how self-awareness supports wellbeing.",
      lesson: {
        sections: [
          {
            heading: "Every person has strengths",
            body: "Self-awareness means noticing what you are good at, what you value and what you need. Strengths might include kindness, curiosity, teamwork or persistence. Knowing strengths helps confidence; knowing needs helps us ask for support.",
          },
          {
            heading: "Identity is personal",
            body: "Identity includes interests, abilities, family, culture and experiences. It is normal to feel proud, unsure or different from others. Reflecting on identity helps us make choices that feel true to ourselves.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pyppe-u1-l11-c1-q1",
          "foundation",
          "Which is an example of self-awareness?",
          [
            ["a", "Knowing what makes you feel proud"],
            ["b", "Ignoring your feelings"],
            ["c", "Copying someone else's interests"],
            ["d", "Never asking for help"],
          ],
          "a",
          [
            [
              "definition",
              "Self-awareness",
              "Self-awareness means knowing your feelings, strengths and needs.",
            ],
          ],
          [
            [
              "Knowing what makes you proud shows awareness of your inner life.",
              1,
              "B",
            ],
          ],
          "**(a)** Knowing what makes you feel proud",
          ["Confusing self-awareness with ignoring feelings."],
        ),
        openQ(
          "pyppe-u1-l11-c1-q2",
          "core",
          2,
          "Name two personal strengths and explain how they help you.",
          [
            [
              "principle",
              "Strengths",
              "Recognising strengths supports confidence and choice-making.",
            ],
          ],
          [
            ["Name one strength such as patience or creativity.", 1, "M"],
            ["Explain how it helps in a situation.", 1, "A"],
          ],
          "Example: teamwork helps in group work; curiosity helps learning.",
          {
            commonErrors: [
              "Listing strengths without context.",
              "Only naming one strength.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l11-c1-q3",
          "challenge",
          3,
          "Explain why knowing your needs is part of self-awareness.",
          [
            [
              "principle",
              "Needs and wellbeing",
              "Recognising needs helps people seek support and make healthy choices.",
            ],
          ],
          [
            ["Needs may include rest, safety, friendship or help.", 1, "M"],
            ["Ignoring needs can lead to stress or unhealthy choices.", 1, "M"],
            ["Conclude that awareness supports better decisions.", 1, "A"],
          ],
          "Knowing needs helps people ask for support and choose actions that protect wellbeing.",
          {
            commonErrors: [
              "Thinking needs are only physical.",
              "Ignoring emotional or social needs.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l11-c1-q4",
          "challenge",
          6,
          "Create a 'strengths and needs' reflection.",
          [
            [
              "skill",
              "Self-reflection",
              "Reflection connects strengths, needs and wellbeing.",
            ],
            [
              "context",
              "Personal reflection",
              "Answers should be honest and specific.",
            ],
          ],
          [
            ["a", "Name two strengths you have.", 1, "M"],
            [
              "a",
              "Examples: listening, persistence, creativity, kindness.",
              1,
              "A",
            ],
            ["b", "Name two things you need to feel well.", 1, "M"],
            [
              "b",
              "Examples: sleep, friendship, quiet time, help with work.",
              1,
              "R",
            ],
            ["c", "Suggest one way to use a strength to meet a need.", 1, "M"],
            ["c", "Example: use teamwork to ask classmates for help.", 1, "A"],
          ],
          "(a) Listening/persistence. (b) Sleep/friendship. (c) Use teamwork to seek help.",
          {
            parts: [
              { label: "a", prompt: "Name two strengths.", marks: 2 },
              { label: "b", prompt: "Name two needs.", marks: 2 },
              { label: "c", prompt: "Link a strength to a need.", marks: 2 },
            ],
            commonErrors: [
              "Strengths without needs.",
              "No connection between them.",
            ],
          },
        ),
        mcqQ(
          "pyppe-u1-l11-c1-q5",
          "foundation",
          "Which is part of a person's identity?",
          [
            ["a", "Interests, family, culture and experiences"],
            ["b", "Only physical appearance"],
            ["c", "Only school marks"],
            ["d", "Only popularity"],
          ],
          "a",
          [
            [
              "definition",
              "Identity",
              "Identity includes interests, abilities, family, culture and experiences.",
            ],
          ],
          [
            [
              "Identity is broad, covering many parts of who we are, not just looks or marks.",
              1,
              "B",
            ],
          ],
          "**(a)** Interests, family, culture and experiences",
          ["Reducing identity to one aspect."],
        ),
        mcqQ(
          "pyppe-u1-l11-c1-q6",
          "core",
          "Why is it helpful to know your strengths?",
          [
            ["a", "It helps you feel confident and make good choices"],
            ["b", "It means you never make mistakes"],
            ["c", "It lets you ignore your needs"],
            ["d", "It guarantees others will like you"],
          ],
          "a",
          [
            [
              "principle",
              "Strengths and confidence",
              "Recognising strengths supports confidence and choice-making.",
            ],
          ],
          [
            [
              "Knowing strengths builds confidence and guides positive choices.",
              1,
              "B",
            ],
          ],
          "**(a)** It helps you feel confident and make good choices",
          ["Thinking strengths remove all challenges."],
        ),
        mcqQ(
          "pyppe-u1-l11-c1-q7",
          "foundation",
          "A student says, 'I feel proud when I help my friend.' This shows...",
          [
            ["a", "Self-awareness of feelings and values"],
            ["b", "A lack of self-awareness"],
            ["c", "Copying someone else's feelings"],
            ["d", "Ignoring personal needs"],
          ],
          "a",
          [
            [
              "definition",
              "Self-awareness",
              "Self-awareness means noticing your feelings, strengths and needs.",
            ],
          ],
          [
            [
              "Noticing pride shows awareness of inner feelings and values.",
              1,
              "B",
            ],
          ],
          "**(a)** Self-awareness of feelings and values",
          ["Missing the connection to inner awareness."],
        ),
        mcqQ(
          "pyppe-u1-l11-c1-q8",
          "core",
          "Which is an example of a personal need?",
          [
            ["a", "Quiet time to rest"],
            ["b", "Winning every game"],
            ["c", "Being the loudest person"],
            ["d", "Never asking questions"],
          ],
          "a",
          [
            [
              "definition",
              "Needs",
              "Needs are things required for wellbeing, such as rest, safety or friendship.",
            ],
          ],
          [
            [
              "Rest is a need; winning games or being loud are not needs.",
              1,
              "B",
            ],
          ],
          "**(a)** Quiet time to rest",
          ["Confusing wants or preferences with needs."],
        ),
        mcqQ(
          "pyppe-u1-l11-c1-q9",
          "foundation",
          "In self-awareness, 'values' means...",
          [
            ["a", "Things you believe are important"],
            ["b", "Things you can buy"],
            ["c", "Things other people think"],
            ["d", "Things you are forced to do"],
          ],
          "a",
          [
            [
              "definition",
              "Values",
              "Values are beliefs about what matters, guiding choices.",
            ],
          ],
          [
            [
              "Values are personal beliefs about importance, not possessions or rules.",
              1,
              "B",
            ],
          ],
          "**(a)** Things you believe are important",
          ["Confusing values with material things."],
        ),
        mcqQ(
          "pyppe-u1-l11-c1-q10",
          "challenge",
          "Why might two classmates have different strengths?",
          [
            ["a", "They have different interests, experiences and abilities"],
            ["b", "One is always better than the other"],
            ["c", "Strengths are decided by teachers"],
            ["d", "Everyone has exactly the same strengths"],
          ],
          "a",
          [
            [
              "principle",
              "Individual differences",
              "People develop different strengths from their experiences and interests.",
            ],
          ],
          [
            [
              "Different backgrounds and interests lead to different strengths.",
              1,
              "B",
            ],
          ],
          "**(a)** They have different interests, experiences and abilities",
          ["Assuming strengths are identical or fixed."],
        ),
        mcqQ(
          "pyppe-u1-l11-c1-q11",
          "core",
          "Which action best shows self-awareness?",
          [
            ["a", "Noticing you feel tired and asking for a break"],
            ["b", "Pushing on until you collapse"],
            ["c", "Blaming others for your feelings"],
            ["d", "Ignoring how you feel all day"],
          ],
          "a",
          [
            [
              "skill",
              "Self-awareness in action",
              "Noticing feelings and needs and responding is self-awareness.",
            ],
          ],
          [
            [
              "Recognising tiredness and asking for rest shows awareness and healthy choice.",
              1,
              "B",
            ],
          ],
          "**(a)** Noticing you feel tired and asking for a break",
          ["Ignoring or blaming instead of noticing."],
        ),
        openQ(
          "pyppe-u1-l11-c1-q12",
          "core",
          2,
          "Name one personal strength and one personal need, and explain how knowing them helps you.",
          [
            [
              "principle",
              "Strengths and needs",
              "Knowing strengths and needs supports confidence and healthy choices.",
            ],
          ],
          [
            [
              "Name a strength such as patience and a need such as sleep.",
              1,
              "M",
            ],
            [
              "Explain how awareness helps, such as asking for rest or using patience.",
              1,
              "A",
            ],
          ],
          "Example: strength is listening; need is quiet time; knowing this helps me ask for calm moments.",
          {
            commonErrors: [
              "Listing without explaining.",
              "Confusing wants with needs.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l11-c1-q13",
          "core",
          3,
          "Explain why identity is more than what you look like.",
          [
            [
              "principle",
              "Identity",
              "Identity includes interests, abilities, family, culture and experiences.",
            ],
          ],
          [
            ["Appearance is only one small part of identity.", 1, "M"],
            [
              "Identity also includes interests, family, culture and experiences.",
              1,
              "M",
            ],
            [
              "Conclude that understanding this supports self-acceptance.",
              1,
              "A",
            ],
          ],
          "Identity includes many parts beyond appearance, which supports understanding and self-acceptance.",
          {
            commonErrors: [
              "Focusing only on looks.",
              "Ignoring cultural or family parts of identity.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l11-c1-q14",
          "challenge",
          3,
          "A student says, 'I am not good at anything.' Explain how self-awareness could change this view.",
          [
            [
              "principle",
              "Self-awareness and confidence",
              "Recognising real strengths counters negative self-views.",
            ],
          ],
          [
            [
              "The statement ignores strengths the student may not have noticed.",
              1,
              "M",
            ],
            [
              "Self-awareness helps identify genuine abilities and efforts.",
              1,
              "M",
            ],
            [
              "Conclude that noticing strengths builds a fairer self-image.",
              1,
              "A",
            ],
          ],
          "Self-awareness helps the student notice real strengths, replacing 'not good at anything' with an accurate view.",
          {
            commonErrors: [
              "Agreeing with the negative view.",
              "No suggestion of noticing strengths.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l11-c1-q15",
          "challenge",
          6,
          "Write a short 'All About Me' reflection.",
          [
            [
              "skill",
              "Self-reflection",
              "Reflection connects strengths, interests, needs and identity.",
            ],
            [
              "context",
              "Personal reflection",
              "Answers should be honest and specific.",
            ],
          ],
          [
            ["a", "Name two things you are good at.", 1, "M"],
            [
              "a",
              "Examples: reading, running, helping others, drawing.",
              1,
              "A",
            ],
            ["b", "Name one interest and one need.", 1, "M"],
            [
              "b",
              "Examples: interest in animals; need for quiet time.",
              1,
              "R",
            ],
            ["c", "Explain how this reflection helps you.", 1, "M"],
            [
              "c",
              "It supports confidence, choices and asking for what you need.",
              1,
              "A",
            ],
          ],
          "(a) Two strengths. (b) Interest plus need. (c) Supports confidence and choices.",
          {
            parts: [
              { label: "a", prompt: "Name two strengths.", marks: 2 },
              { label: "b", prompt: "Name an interest and a need.", marks: 2 },
              { label: "c", prompt: "Explain benefit.", marks: 2 },
            ],
            commonErrors: ["Vague answers.", "No link to wellbeing."],
          },
        ),
        {
          id: "pyppe-u1-l11-c1-q16",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Mia wrote a reflection listing 3 strengths and 2 needs. (a) How many items did she list in total? (b) How many of them were needs?",
          parts: [
            { label: "a", prompt: "Total number of items listed.", marks: 1 },
            {
              label: "b",
              prompt: "Number of items that were needs.",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 5 },
              { label: "b", answer: 2 },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Counting items",
                "Add the numbers of each type to find the total.",
              ],
            ],
            [
              ["a", "3 strengths plus 2 needs gives 5 items in total.", 1, "M"],
              ["b", "The reflection listed 2 needs.", 1, "M"],
            ],
            "(a) 5 items; (b) 2 needs",
            ["Adding incorrectly or mixing up strengths and needs."],
          ),
        },
      ],
    },
    {
      id: "pyppe-u1-emotions",
      title: "Emotions and self-regulation",
      skill:
        "Name emotions, recognise triggers and use coping strategies to manage feelings safely.",
      lesson: {
        sections: [
          {
            heading: "All emotions are normal",
            body: "Feelings such as joy, anger, fear, sadness and worry are normal. Naming an emotion helps us understand it: 'I feel frustrated' is clearer than 'I feel bad.' Emotions give information, but they do not have to control our actions.",
          },
          {
            heading: "Managing big feelings",
            body: "**Self-regulation** means pausing, breathing, choosing a strategy and acting safely. Strategies include deep breaths, counting, walking away, talking to a trusted adult or using calm-down tools. Different strategies work for different people.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pyppe-u1-l11-c2-q1",
          "foundation",
          "What is a healthy way to manage anger?",
          [
            ["a", "Hit something"],
            ["b", "Take deep breaths and choose a calm action"],
            ["c", "Shout at others"],
            ["d", "Ignore the feeling forever"],
          ],
          "b",
          [
            [
              "technique",
              "Self-regulation",
              "Healthy strategies include breathing, pausing and safe actions.",
            ],
          ],
          [
            [
              "Deep breaths and calm action help regulate emotion safely.",
              1,
              "B",
            ],
          ],
          "**(b)** Take deep breaths and choose a calm action",
          ["Choosing harmful or avoidant strategies."],
        ),
        openQ(
          "pyppe-u1-l11-c2-q2",
          "core",
          2,
          "Name two emotions and one coping strategy for each.",
          [
            [
              "definition",
              "Emotion and coping",
              "Emotions are feelings; coping strategies help manage them.",
            ],
          ],
          [
            [
              "Name one emotion such as worry and a strategy such as breathing.",
              1,
              "M",
            ],
            [
              "Name a second emotion and strategy such as talking to an adult.",
              1,
              "A",
            ],
          ],
          "Example: worry → deep breaths; anger → walk away and count.",
          {
            commonErrors: [
              "Naming emotions without strategies.",
              "Only giving one pair.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l11-c2-q3",
          "challenge",
          3,
          "Explain why naming an emotion can help manage it.",
          [
            [
              "principle",
              "Emotional literacy",
              "Naming feelings creates distance and helps choose responses.",
            ],
          ],
          [
            ["Naming turns a vague feeling into a clearer idea.", 1, "M"],
            ["It helps identify triggers and choose strategies.", 1, "M"],
            [
              "Conclude that emotional awareness supports self-regulation.",
              1,
              "A",
            ],
          ],
          "Naming emotions helps us understand triggers and choose healthy responses instead of reacting.",
          {
            commonErrors: [
              "Saying naming removes the emotion.",
              "Ignoring trigger identification.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l11-c2-q4",
          "challenge",
          6,
          "A student feels nervous before a presentation.",
          [
            [
              "context",
              "Nervousness scenario",
              "Nervousness is normal; strategies can reduce its effect.",
            ],
          ],
          [
            ["a", "Name the emotion and one possible trigger.", 1, "M"],
            ["a", "Example: nervous; fear of mistakes or audience.", 1, "A"],
            ["b", "Suggest two coping strategies.", 1, "M"],
            [
              "b",
              "Examples: deep breaths, practise, talk to teacher, positive self-talk.",
              1,
              "R",
            ],
            ["c", "Explain how preparation can help.", 1, "M"],
            [
              "c",
              "Knowing the material increases confidence and reduces worry.",
              1,
              "A",
            ],
          ],
          "(a) Nervous; fear of mistakes. (b) Breaths, practise, talk to teacher. (c) Preparation builds confidence.",
          {
            parts: [
              { label: "a", prompt: "Name emotion and trigger.", marks: 2 },
              { label: "b", prompt: "Suggest two strategies.", marks: 2 },
              { label: "c", prompt: "Explain preparation.", marks: 2 },
            ],
            commonErrors: [
              "Ignoring normality of nerves.",
              "Strategies that increase panic.",
            ],
          },
        ),
        mcqQ(
          "pyppe-u1-l11-c2-q5",
          "foundation",
          "Why is naming a feeling helpful?",
          [
            ["a", "It makes the feeling clearer and easier to understand"],
            ["b", "It removes the feeling instantly"],
            ["c", "It makes the feeling worse"],
            ["d", "It stops others from caring"],
          ],
          "a",
          [
            [
              "principle",
              "Naming emotions",
              "Naming a feeling turns a vague feeling into a clearer idea.",
            ],
          ],
          [
            [
              "Naming helps understand the feeling and choose a response.",
              1,
              "B",
            ],
          ],
          "**(a)** It makes the feeling clearer and easier to understand",
          ["Thinking naming removes the emotion."],
        ),
        mcqQ(
          "pyppe-u1-l11-c2-q6",
          "core",
          "A 'trigger' is...",
          [
            ["a", "Something that causes a strong feeling"],
            ["b", "A calm-down tool"],
            ["c", "A type of game"],
            ["d", "A school rule"],
          ],
          "a",
          [
            [
              "definition",
              "Trigger",
              "A trigger is something that causes a strong feeling.",
            ],
          ],
          [
            [
              "Triggers cause feelings; calm-down tools help manage them.",
              1,
              "B",
            ],
          ],
          "**(a)** Something that causes a strong feeling",
          ["Confusing triggers with coping strategies."],
        ),
        mcqQ(
          "pyppe-u1-l11-c2-q7",
          "foundation",
          "Which is a safe way to handle anger?",
          [
            ["a", "Count to ten and take deep breaths"],
            ["b", "Hit a wall"],
            ["c", "Say hurtful things"],
            ["d", "Keep it inside forever"],
          ],
          "a",
          [
            [
              "technique",
              "Self-regulation",
              "Pausing and breathing help manage anger safely.",
            ],
          ],
          [
            [
              "Counting and breathing create a pause that allows a safe choice.",
              1,
              "B",
            ],
          ],
          "**(a)** Count to ten and take deep breaths",
          ["Choosing harmful or avoidant strategies."],
        ),
        mcqQ(
          "pyppe-u1-l11-c2-q8",
          "core",
          "Why do different coping strategies work for different people?",
          [
            ["a", "People have different preferences, situations and triggers"],
            ["b", "Only one strategy works for everyone"],
            ["c", "Strategies never work"],
            ["d", "Adults choose for children"],
          ],
          "a",
          [
            [
              "principle",
              "Individual strategies",
              "Different people need different strategies for different situations.",
            ],
          ],
          [
            [
              "Preferences and contexts differ, so the best strategy varies.",
              1,
              "B",
            ],
          ],
          "**(a)** People have different preferences, situations and triggers",
          ["Assuming one strategy fits all."],
        ),
        mcqQ(
          "pyppe-u1-l11-c2-q9",
          "challenge",
          "Why shouldn't strong emotions control our actions?",
          [
            [
              "a",
              "We can pause and choose a response that keeps us and others safe",
            ],
            ["b", "Emotions are never real"],
            ["c", "Acting on feelings is always best"],
            ["d", "Adults decide all our feelings"],
          ],
          "a",
          [
            [
              "principle",
              "Self-regulation",
              "Self-regulation means choosing actions safely despite strong feelings.",
            ],
          ],
          [
            [
              "Pausing allows choice; acting on raw emotion can cause harm.",
              1,
              "B",
            ],
          ],
          "**(a)** We can pause and choose a response that keeps us and others safe",
          ["Thinking emotions must be obeyed or ignored."],
        ),
        mcqQ(
          "pyppe-u1-l11-c2-q10",
          "foundation",
          "Self-regulation means...",
          [
            ["a", "Managing feelings and actions in a healthy way"],
            ["b", "Never feeling anything"],
            ["c", "Copying others' reactions"],
            ["d", "Hiding all emotions"],
          ],
          "a",
          [
            [
              "definition",
              "Self-regulation",
              "Self-regulation is managing feelings and actions safely.",
            ],
          ],
          [
            [
              "Self-regulation balances acknowledging feelings with choosing safe actions.",
              1,
              "B",
            ],
          ],
          "**(a)** Managing feelings and actions in a healthy way",
          ["Confusing regulation with suppression."],
        ),
        openQ(
          "pyppe-u1-l11-c2-q11",
          "core",
          2,
          "Name two triggers and a coping strategy that could help with each.",
          [
            [
              "definition",
              "Triggers and coping",
              "Triggers cause feelings; strategies help manage responses.",
            ],
          ],
          [
            ["Name a trigger such as losing a game.", 1, "M"],
            [
              "Match a strategy such as deep breaths or talking to an adult.",
              1,
              "A",
            ],
          ],
          "Example: trigger = losing → strategy = take breaths and try again.",
          {
            commonErrors: [
              "Triggers without strategies.",
              "Strategies that harm safety.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l11-c2-q12",
          "core",
          3,
          "Explain the steps of self-regulation: pause, choose, act.",
          [
            [
              "technique",
              "Self-regulation steps",
              "Pausing creates space to choose a safe action.",
            ],
          ],
          [
            ["Pause means stopping before reacting.", 1, "M"],
            [
              "Choose means picking a strategy such as breathing or walking away.",
              1,
              "M",
            ],
            ["Act means doing the chosen safe action.", 1, "A"],
          ],
          "Pause, choose a strategy, then act safely; this prevents hurtful reactions.",
          { commonErrors: ["Skipping the pause.", "Choosing unsafe actions."] },
        ),
        openQ(
          "pyppe-u1-l11-c2-q13",
          "challenge",
          3,
          "Explain why it is normal to feel different emotions at different times.",
          [
            [
              "principle",
              "Emotional normality",
              "Emotions change with situations; all feelings are information.",
            ],
          ],
          [
            ["Different events create different feelings.", 1, "M"],
            ["Feelings can change quickly and are temporary.", 1, "M"],
            [
              "Conclude that noticing changes helps self-understanding.",
              1,
              "A",
            ],
          ],
          "Emotions change with situations and are temporary; noticing them builds self-understanding.",
          {
            commonErrors: [
              "Thinking some emotions are bad.",
              "Expecting feelings to stay fixed.",
            ],
          },
        ),
        openQ(
          "pyppe-u1-l11-c2-q14",
          "challenge",
          6,
          "Sam feels jealous when a friend plays with someone else.",
          [
            [
              "context",
              "Jealousy scenario",
              "Jealousy is normal; it can be managed with awareness and strategies.",
            ],
            [
              "skill",
              "Emotional regulation",
              "Name the feeling, find the trigger and choose safe actions.",
            ],
          ],
          [
            ["a", "Name the emotion and one possible trigger.", 1, "M"],
            [
              "a",
              "Example: jealous; friend spending time with another person.",
              1,
              "A",
            ],
            ["b", "Suggest two coping strategies.", 1, "M"],
            [
              "b",
              "Examples: take breaths, talk to the friend, find another activity.",
              1,
              "R",
            ],
            ["c", "Explain how talking can help.", 1, "M"],
            [
              "c",
              "Talking shares feelings and may reveal the friend still values Sam.",
              1,
              "A",
            ],
          ],
          "(a) Jealous; friend's other company. (b) Breaths, talk, other activity. (c) Talking builds understanding.",
          {
            parts: [
              { label: "a", prompt: "Name emotion and trigger.", marks: 2 },
              { label: "b", prompt: "Suggest two strategies.", marks: 2 },
              { label: "c", prompt: "Explain talking benefit.", marks: 2 },
            ],
            commonErrors: [
              "Acting on jealousy without pausing.",
              "Blaming the friend unfairly.",
            ],
          },
        ),
        {
          id: "pyppe-u1-l11-c2-q15",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A feelings chart shows 8 emotions. Ben can name 5 of them. (a) How many can he not yet name? (b) After learning 3 more, how many can he name?",
          parts: [
            {
              label: "a",
              prompt: "Number of emotions Ben cannot name yet.",
              marks: 1,
            },
            {
              label: "b",
              prompt: "Number of emotions Ben can name after learning 3 more.",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 3 },
              { label: "b", answer: 8 },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Simple subtraction and addition",
                "Subtract to find missing, add to find new total.",
              ],
            ],
            [
              ["a", "8 emotions minus 5 known gives 3 not yet named.", 1, "M"],
              [
                "b",
                "5 plus 3 newly learned gives 8 emotions he can name.",
                1,
                "M",
              ],
            ],
            "(a) 3 emotions; (b) 8 emotions",
            ["Subtracting the wrong direction or adding incorrectly."],
          ),
        },
        {
          id: "pyppe-u1-l11-c2-q16",
          difficulty: "core",
          totalMarks: 2,
          stem: "A calm-down routine uses one breath cycle of 4 counts in and 4 counts out. (a) How many counts are in one breath cycle? (b) How many counts are in two breath cycles?",
          parts: [
            { label: "a", prompt: "Counts in one breath cycle.", marks: 1 },
            { label: "b", prompt: "Counts in two breath cycles.", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 8, unit: "counts" },
              { label: "b", answer: 16, unit: "counts" },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Adding counts",
                "One cycle is 4 plus 4; two cycles double it.",
              ],
            ],
            [
              ["a", "4 counts in plus 4 counts out gives 8 counts.", 1, "M"],
              ["b", "Two cycles of 8 counts give 16 counts.", 1, "M"],
            ],
            "(a) 8 counts; (b) 16 counts",
            ["Forgetting to add both parts of the breath."],
          ),
        },
      ],
    },
  ],
};

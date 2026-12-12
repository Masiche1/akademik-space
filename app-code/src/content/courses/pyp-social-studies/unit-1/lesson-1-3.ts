import type { Lesson } from "../../../types.ts";
import { mcqQ, openQ } from "../helpers.ts";

export const lesson13: Lesson = {
  id: "pypss-u1-lesson-1-3",
  code: "1-3",
  title: "Rights, Roles and Community Responsibility",
  goal: "I CAN explain rights and responsibilities, describe how communities make decisions, and take responsible action.",
  standards: [
    "PYP Social Studies: People and cultures",
    "PYP transdisciplinary theme: Who We Are",
    "PYP approaches to learning: Social",
  ],
  vocabulary: [
    {
      term: "Right",
      definition:
        "Something every person should be able to have or do, such as safety, education or respect.",
    },
    {
      term: "Responsibility",
      definition: "Something a person should do to help themselves and others.",
    },
    {
      term: "Citizen",
      definition: "A member of a community who takes part in its life.",
    },
    {
      term: "Participation",
      definition: "Taking part in decisions or activities that affect a group.",
    },
    {
      term: "Fairness",
      definition:
        "Treating people equally and making choices that respect everyone's needs.",
    },
    {
      term: "Action",
      definition: "Something a person does to improve a situation.",
    },
  ],
  concepts: [
    {
      id: "pypss-u1-rights-responsibilities",
      title: "Rights and responsibilities",
      skill:
        "Distinguish rights from responsibilities and explain how both protect a healthy community.",
      lesson: {
        sections: [
          {
            heading: "Rights protect people",
            body: "**Rights** are basic needs and freedoms every person deserves, such as safety, food, shelter, education and respect. Rights belong to everyone, but they must be balanced with the rights of others.",
          },
          {
            heading: "Responsibilities support rights",
            body: "A **responsibility** is what we do to keep rights working: listening, sharing, helping, following safety rules and speaking up when something is unfair. Rights without responsibilities can become selfish; responsibilities without rights can become unfair.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypss-u1-l13-c1-q1",
          "foundation",
          "Which is a responsibility in a classroom?",
          [
            ["a", "Being treated fairly"],
            ["b", "Listening when others speak"],
            ["c", "Having a turn to speak"],
            ["d", "Feeling safe"],
          ],
          "b",
          [
            [
              "definition",
              "Responsibility",
              "A responsibility is something a person should do to support the group.",
            ],
          ],
          [
            [
              "Listening helps everyone be heard and keeps the class safe and fair.",
              1,
              "B",
            ],
          ],
          "**(b)** Listening when others speak",
          ["Confusing a responsibility with a right."],
        ),
        openQ(
          "pypss-u1-l13-c1-q2",
          "core",
          2,
          "Give one right and one responsibility that are linked.",
          [
            [
              "definition",
              "Rights and responsibilities",
              "Rights are what people may have or do; responsibilities are what they should do for others.",
            ],
          ],
          [
            ["Name a right, such as education or safety.", 1, "M"],
            [
              "Name a linked responsibility, such as attending school, listening or keeping spaces safe.",
              1,
              "A",
            ],
          ],
          "Example: the right to education is linked to the responsibility to attend, listen and respect learning.",
          {
            commonErrors: [
              "Naming two rights or two responsibilities.",
              "Not explaining the link between them.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l13-c1-q3",
          "challenge",
          3,
          "Explain why rights must be balanced with responsibilities.",
          [
            [
              "principle",
              "Balance",
              "Rights protect individuals; responsibilities prevent harm and protect others' rights.",
            ],
            [
              "context",
              "Example",
              "Freedom to speak is balanced by responsibility not to insult or endanger others.",
            ],
          ],
          [
            ["Rights allow people to act or have needs met.", 1, "M"],
            [
              "Responsibilities stop one person's rights from harming another's.",
              1,
              "M",
            ],
            ["Conclude that balance creates fairness and safety.", 1, "A"],
          ],
          "Rights allow action, while responsibilities limit harm so everyone can enjoy rights safely.",
          {
            commonErrors: [
              "Saying rights are unlimited.",
              "Giving no example of balancing.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l13-c1-q4",
          "challenge",
          6,
          "A student wants to play loudly during quiet reading time.",
          [
            [
              "context",
              "Classroom rights",
              "Students have a right to learn and a right to express energy, but both must fit the context.",
            ],
            [
              "principle",
              "Fair balance",
              "One person's action should not stop others from enjoying their rights.",
            ],
          ],
          [
            ["a", "Name the right the student wants to exercise.", 1, "M"],
            ["a", "Example: freedom to move or express energy.", 1, "A"],
            ["b", "Name the right affected by loud play.", 1, "M"],
            [
              "b",
              "Example: classmates' right to concentrate and learn.",
              1,
              "R",
            ],
            ["c", "Suggest two fair solutions.", 1, "M"],
            [
              "c",
              "Examples: play in a suitable area or wait until break; use quiet movement during reading.",
              1,
              "A",
            ],
          ],
          "(a) Freedom to move/express. (b) Others' right to learn. (c) Move to a suitable place or wait for break.",
          {
            parts: [
              { label: "a", prompt: "Name the student's right.", marks: 2 },
              { label: "b", prompt: "Name the affected right.", marks: 2 },
              { label: "c", prompt: "Suggest two fair solutions.", marks: 2 },
            ],
            commonErrors: [
              "Ignoring one side's rights.",
              "Suggesting punishment without a fair alternative.",
            ],
          },
        ),
        mcqQ(
          "pypss-u1-l13-c1-q5",
          "foundation",
          "Which is a right?",
          [
            ["a", "Being treated fairly"],
            ["b", "Safety and education for everyone"],
            ["c", "Listening to others"],
            ["d", "Keeping the classroom clean"],
          ],
          "b",
          [
            [
              "definition",
              "Right",
              "A right is something every person should be able to have or do, such as safety or education.",
            ],
          ],
          [["Safety and education are basic needs everyone deserves.", 1, "B"]],
          "**(b)** Safety and education for everyone",
          ["Confusing rights with responsibilities."],
        ),
        mcqQ(
          "pypss-u1-l13-c1-q6",
          "foundation",
          "Which is a responsibility?",
          [
            ["a", "Having a turn to speak"],
            ["b", "Helping keep shared spaces safe"],
            ["c", "Feeling safe"],
            ["d", "Being treated with respect"],
          ],
          "b",
          [
            [
              "definition",
              "Responsibility",
              "A responsibility is something a person should do to help themselves and others.",
            ],
          ],
          [
            [
              "Keeping shared spaces safe is something we should do for others.",
              1,
              "B",
            ],
          ],
          "**(b)** Helping keep shared spaces safe",
          ["Confusing a responsibility with a right."],
        ),
        mcqQ(
          "pypss-u1-l13-c1-q7",
          "core",
          "Why do rights need responsibilities?",
          [
            ["a", "Rights are unlimited"],
            [
              "b",
              "Responsibilities stop one person's rights harming another's",
            ],
            ["c", "Responsibilities are not needed"],
            ["d", "Rights are only for adults"],
          ],
          "b",
          [
            [
              "principle",
              "Balance",
              "Rights protect individuals; responsibilities prevent harm and protect others' rights.",
            ],
          ],
          [
            [
              "Without responsibilities, one person's freedom could harm another's rights.",
              1,
              "B",
            ],
          ],
          "**(b)** Responsibilities stop one person's rights harming another's",
          ["Thinking rights have no limits."],
        ),
        mcqQ(
          "pypss-u1-l13-c1-q8",
          "core",
          "A student has the right to learn. What responsibility matches it?",
          [
            ["a", "Arrive on time and listen during lessons"],
            ["b", "Play loudly during lessons"],
            ["c", "Ignore the teacher"],
            ["d", "Take all the best supplies"],
          ],
          "a",
          [
            [
              "principle",
              "Rights and responsibilities",
              "Rights are what we may do; responsibilities are what we should do to make rights work.",
            ],
          ],
          [
            [
              "Attending and listening lets everyone enjoy the right to learn.",
              1,
              "B",
            ],
          ],
          "**(a)** Arrive on time and listen during lessons",
          ["Choosing actions that stop others learning."],
        ),
        openQ(
          "pypss-u1-l13-c1-q9",
          "foundation",
          2,
          "Name one right and one responsibility you have at school.",
          [
            [
              "definition",
              "Rights and responsibilities",
              "Rights are what people may have or do; responsibilities are what they should do for others.",
            ],
          ],
          [
            [
              "Name a right, such as safety, learning or being treated fairly.",
              1,
              "M",
            ],
            [
              "Name a responsibility, such as listening, tidying or helping.",
              1,
              "A",
            ],
          ],
          "Example: the right to learn is linked to the responsibility to attend and listen.",
          {
            commonErrors: [
              "Naming two rights or two responsibilities.",
              "Not linking them to school life.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l13-c1-q10",
          "core",
          3,
          "Explain the difference between a right and a responsibility.",
          [
            [
              "definition",
              "Rights and responsibilities",
              "Rights are what people may have or do; responsibilities are what they should do.",
            ],
          ],
          [
            [
              "A right is something everyone deserves, like safety or education.",
              1,
              "M",
            ],
            [
              "A responsibility is something we should do for others, like listening or sharing.",
              1,
              "M",
            ],
            [
              "Conclude that rights need responsibilities to stay fair.",
              1,
              "A",
            ],
          ],
          "Rights are what we may have; responsibilities are what we should do to keep rights working for everyone.",
          {
            commonErrors: [
              "Using the terms interchangeably.",
              "Giving no examples.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l13-c1-q11",
          "core",
          3,
          "Give an example of how two people's rights might need balancing.",
          [
            [
              "principle",
              "Fair balance",
              "One person's action should not stop others enjoying their rights.",
            ],
            [
              "context",
              "Example",
              "Freedom to play must fit around others' right to learn.",
            ],
          ],
          [
            [
              "Name two rights that could clash, such as play and quiet learning.",
              1,
              "M",
            ],
            ["Explain how balancing them keeps both fairly met.", 1, "M"],
            [
              "Conclude that fairness means finding a solution for everyone.",
              1,
              "A",
            ],
          ],
          "For example, playing loudly and learning quietly clash; taking turns or using different spaces balances both.",
          {
            commonErrors: [
              "Choosing only one side's rights.",
              "Suggesting one right should always win.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l13-c1-q12",
          "challenge",
          4,
          "At break time, two students both want the only football. Answer the questions.",
          [
            [
              "context",
              "Sharing resources",
              "Limited resources need fair sharing so everyone's rights are met.",
            ],
            [
              "principle",
              "Fairness",
              "Fairness means equal chances and respectful solutions.",
            ],
          ],
          [
            ["a", "Name one right each student has in this situation.", 1, "M"],
            [
              "a",
              "Give two accurate answers, such as a turn to play or equal access.",
              1,
              "A",
            ],
            ["b", "Suggest two fair ways they could share the ball.", 1, "M"],
            [
              "b",
              "Examples: take turns by time or agree on a sharing plan together.",
              1,
              "A",
            ],
          ],
          "(a) Each has a right to play fairly. (b) Take turns or agree a sharing plan.",
          {
            parts: [
              {
                label: "a",
                prompt: "Name one right each student has.",
                marks: 2,
              },
              {
                label: "b",
                prompt: "Suggest two fair ways to share.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Letting the strongest student always win.",
              "Suggesting they never share.",
            ],
          },
        ),
        {
          id: "pypss-u1-l13-c1-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Answer the counting questions about rights and responsibilities.",
          parts: [
            {
              label: "a",
              prompt:
                "A class has 24 students and 6 tables shared equally. How many students per table?",
              marks: 1,
            },
            {
              label: "b",
              prompt: "How many weekend days are there in a week?",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 4 },
              { label: "b", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Fairness",
                statement:
                  "Fairness means equal chances and sharing resources reasonably.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Share equally: 24 divided by 6 equals 4 students per table.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "A week has 7 days; 2 are weekend days.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 4 (b) 2",
            commonErrors: [
              "Dividing 6 by 24 instead of 24 by 6.",
              "Counting weekdays instead of weekend days.",
            ],
          },
        },
        mcqQ(
          "pypss-u1-l13-c1-q14",
          "challenge",
          "Why can 'rights without responsibilities' be a problem?",
          [
            ["a", "It is not a problem"],
            [
              "b",
              "People may use their rights in ways that harm others' rights",
            ],
            ["c", "Responsibilities are always bad"],
            ["d", "Rights disappear completely"],
          ],
          "b",
          [
            [
              "principle",
              "Balance",
              "Rights need responsibilities so one person's freedom does not harm another.",
            ],
          ],
          [
            [
              "Unlimited rights without responsibilities can create unfairness and harm.",
              1,
              "B",
            ],
          ],
          "**(b)** People may use their rights in ways that harm others' rights",
          ["Thinking rights need no limits."],
        ),
        openQ(
          "pypss-u1-l13-c1-q15",
          "challenge",
          4,
          "The class must agree on new classroom rules. Suggest two fair rules and explain why each balances rights.",
          [
            [
              "context",
              "Classroom rules",
              "Good rules protect everyone's rights to learn and feel safe.",
            ],
            [
              "principle",
              "Fair balance",
              "Fair rules limit harm so all rights can be enjoyed.",
            ],
          ],
          [
            [
              "a",
              "Suggest two fair rules, such as taking turns or keeping voices low during work.",
              1,
              "M",
            ],
            [
              "a",
              "Give a second rule, such as asking before borrowing or tidying shared areas.",
              1,
              "A",
            ],
            [
              "b",
              "Explain how each rule protects a right for everyone.",
              1,
              "R",
            ],
            [
              "b",
              "Conclude that fair rules balance freedom with responsibility.",
              1,
              "A",
            ],
          ],
          "(a) Turn-taking or quiet voices. (b) These protect everyone's right to learn and play fairly.",
          {
            parts: [
              { label: "a", prompt: "Suggest two fair rules.", marks: 2 },
              {
                label: "b",
                prompt: "Explain how each balances rights.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Rules that favour only one group.",
              "Rules without explaining the rights they protect.",
            ],
          },
        ),
        mcqQ(
          "pypss-u1-l13-c1-q16",
          "core",
          "Which shows a responsibility?",
          [
            ["a", "Being safe"],
            ["b", "Sharing toys so everyone has a turn"],
            ["c", "Having a turn"],
            ["d", "Being respected"],
          ],
          "b",
          [
            [
              "definition",
              "Responsibility",
              "A responsibility is something a person should do to help others.",
            ],
          ],
          [
            [
              "Sharing toys is something we should do to help the group.",
              1,
              "B",
            ],
          ],
          "**(b)** Sharing toys so everyone has a turn",
          ["Confusing rights like safety or respect with responsibilities."],
        ),
      ],
    },
    {
      id: "pypss-u1-community-participation",
      title: "Community participation",
      skill:
        "Describe how citizens participate in communities and explain why participation makes decisions more fair.",
      lesson: {
        sections: [
          {
            heading: "Citizens take part",
            body: "**Participation** means helping decide or act for the good of a group. Citizens can vote, join clean-up days, serve as monitors, share ideas or support neighbours. Even young people can participate by sharing opinions and helping responsibly.",
          },
          {
            heading: "Participation makes decisions fairer",
            body: "When many voices are heard, leaders learn what people really need. A decision made only by a few may miss important problems. Fair participation includes listening to quieter voices and explaining reasons clearly.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypss-u1-l13-c2-q1",
          "foundation",
          "Which is an example of community participation?",
          [
            ["a", "Waiting for someone else to do everything"],
            ["b", "Joining a clean-up day"],
            ["c", "Refusing to share ideas"],
            ["d", "Ignoring rules"],
          ],
          "b",
          [
            [
              "definition",
              "Participation",
              "Participation is taking part in activities or decisions that affect the community.",
            ],
          ],
          [["Joining a clean-up day helps the shared environment.", 1, "B"]],
          "**(b)** Joining a clean-up day",
          ["Confusing participation with passive waiting."],
        ),
        openQ(
          "pypss-u1-l13-c2-q2",
          "core",
          2,
          "Describe two ways young people can participate in their community.",
          [
            [
              "principle",
              "Participation",
              "Participation can be practical help or sharing ideas respectfully.",
            ],
          ],
          [
            [
              "Name practical help, such as tidying, helping a neighbour or joining a project.",
              1,
              "M",
            ],
            [
              "Name idea-sharing, such as giving feedback, voting in class or suggesting solutions.",
              1,
              "A",
            ],
          ],
          "Examples: help clean a park, donate unused items, give kind feedback, vote on class rules or join a school project.",
          {
            commonErrors: [
              "Only naming adult actions.",
              "Suggesting actions that break rules or safety.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l13-c2-q3",
          "challenge",
          3,
          "Explain why listening to many voices makes a community decision more fair.",
          [
            [
              "principle",
              "Inclusive decision-making",
              "More voices reveal more needs and reduce the chance that one group dominates.",
            ],
            [
              "context",
              "Example",
              "Asking students about playground rules may reveal needs adults did not notice.",
            ],
          ],
          [
            ["Different people experience the community differently.", 1, "M"],
            [
              "Hearing more voices reveals needs that might otherwise be missed.",
              1,
              "M",
            ],
            [
              "Conclude that inclusive listening improves fairness and trust.",
              1,
              "A",
            ],
          ],
          "Hearing many voices reveals different needs and prevents decisions from serving only one group.",
          {
            commonErrors: [
              "Saying participation is only voting.",
              "Ignoring quieter or less powerful voices.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l13-c2-q4",
          "challenge",
          6,
          "The class must choose a charity for a fundraising day.",
          [
            [
              "context",
              "Class decision",
              "A fair decision uses evidence, listens to members and explains the choice.",
            ],
            [
              "principle",
              "Participation",
              "Participation means more than voting; it includes research, discussion and responsibility.",
            ],
          ],
          [
            [
              "a",
              "Name two ways students could learn about each charity option.",
              1,
              "M",
            ],
            [
              "a",
              "Examples: read reliable information or ask the charity representative.",
              1,
              "A",
            ],
            [
              "b",
              "Explain why a secret ballot or discussion can both be useful.",
              1,
              "M",
            ],
            [
              "b",
              "Discussion shares reasons; ballot lets quieter students choose without pressure.",
              1,
              "R",
            ],
            [
              "c",
              "Describe one responsibility after the class chooses.",
              1,
              "M",
            ],
            [
              "c",
              "Example: help run the event honestly and respect the result.",
              1,
              "A",
            ],
          ],
          "(a) Research or ask representatives. (b) Discussion explains reasons; ballot protects quieter voices. (c) Help run the event and respect the result.",
          {
            parts: [
              { label: "a", prompt: "Name two research methods.", marks: 2 },
              {
                label: "b",
                prompt: "Explain why discussion and ballot are both useful.",
                marks: 2,
              },
              {
                label: "c",
                prompt: "Describe one responsibility after choosing.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Choosing randomly without information.",
              "Refusing to accept the group's decision.",
            ],
          },
        ),
        mcqQ(
          "pypss-u1-l13-c2-q5",
          "foundation",
          "What does participation mean?",
          [
            ["a", "Watching and waiting only"],
            [
              "b",
              "Taking part in decisions or activities for the good of the group",
            ],
            ["c", "Ignoring the rules"],
            ["d", "Refusing to share ideas"],
          ],
          "b",
          [
            [
              "definition",
              "Participation",
              "Participation is taking part in activities or decisions that affect the community.",
            ],
          ],
          [
            [
              "Participation means actively helping or sharing, not just watching.",
              1,
              "B",
            ],
          ],
          "**(b)** Taking part in decisions or activities for the good of the group",
          ["Confusing participation with passive waiting."],
        ),
        mcqQ(
          "pypss-u1-l13-c2-q6",
          "foundation",
          "Which is an example of community participation?",
          [
            ["a", "Waiting for someone else to do everything"],
            ["b", "Joining a clean-up day"],
            ["c", "Refusing to share ideas"],
            ["d", "Breaking shared rules"],
          ],
          "b",
          [
            [
              "definition",
              "Participation",
              "Participation is taking part in activities or decisions that affect the community.",
            ],
          ],
          [["Joining a clean-up day helps the shared environment.", 1, "B"]],
          "**(b)** Joining a clean-up day",
          ["Choosing actions that do not help the group."],
        ),
        mcqQ(
          "pypss-u1-l13-c2-q7",
          "core",
          "Why does hearing many voices make a community decision more fair?",
          [
            ["a", "It does not make a difference"],
            [
              "b",
              "Different people have different needs that leaders might miss",
            ],
            ["c", "Only leaders' opinions matter"],
            ["d", "Listening is always wrong"],
          ],
          "b",
          [
            [
              "principle",
              "Inclusive decision-making",
              "More voices reveal more needs and reduce the chance one group dominates.",
            ],
          ],
          [
            [
              "Different experiences mean different needs; hearing them all prevents unfair decisions.",
              1,
              "B",
            ],
          ],
          "**(b)** Different people have different needs that leaders might miss",
          ["Thinking only leaders' views count."],
        ),
        mcqQ(
          "pypss-u1-l13-c2-q8",
          "core",
          "Which is a way young people can participate in their community?",
          [
            ["a", "Only voting when adults allow"],
            ["b", "Giving feedback, helping projects or suggesting solutions"],
            ["c", "Doing nothing at all"],
            ["d", "Letting only adults help"],
          ],
          "b",
          [
            [
              "principle",
              "Participation",
              "Participation can be practical help or sharing ideas respectfully.",
            ],
          ],
          [
            [
              "Young people can help practically and share ideas, even without voting.",
              1,
              "B",
            ],
          ],
          "**(b)** Giving feedback, helping projects or suggesting solutions",
          ["Thinking young people cannot contribute."],
        ),
        openQ(
          "pypss-u1-l13-c2-q9",
          "foundation",
          2,
          "Name two ways young people can participate in their community.",
          [
            [
              "principle",
              "Participation",
              "Participation can be practical help or sharing ideas respectfully.",
            ],
          ],
          [
            [
              "Name practical help, such as tidying, helping a neighbour or joining a project.",
              1,
              "M",
            ],
            [
              "Name idea-sharing, such as giving feedback or suggesting solutions.",
              1,
              "A",
            ],
          ],
          "Examples: clean a park, donate unused items, give feedback, vote in class or join a project.",
          {
            commonErrors: [
              "Only naming adult actions.",
              "Suggesting unsafe or rule-breaking actions.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l13-c2-q10",
          "core",
          3,
          "Explain why participation makes a community decision more fair.",
          [
            [
              "principle",
              "Inclusive decision-making",
              "More voices reveal more needs and reduce domination by one group.",
            ],
            [
              "context",
              "Example",
              "Asking students about playground rules may reveal needs adults missed.",
            ],
          ],
          [
            ["Different members experience the community differently.", 1, "M"],
            [
              "Hearing more voices reveals needs that might otherwise be missed.",
              1,
              "M",
            ],
            [
              "Conclude that inclusive listening improves fairness and trust.",
              1,
              "A",
            ],
          ],
          "Hearing many voices reveals different needs, so decisions serve more people fairly.",
          {
            commonErrors: [
              "Saying participation is only voting.",
              "Ignoring quieter voices.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l13-c2-q11",
          "core",
          3,
          "Describe one school decision you could help with and how you would participate respectfully.",
          [
            [
              "principle",
              "Participation",
              "Participation means sharing ideas and helping responsibly.",
            ],
            [
              "context",
              "School decisions",
              "Examples: class rules, playground equipment or event planning.",
            ],
          ],
          [
            [
              "Name a real decision, such as choosing a class trip or playground rules.",
              1,
              "M",
            ],
            [
              "Describe how you would share your idea, such as speaking kindly or voting.",
              1,
              "M",
            ],
            [
              "Explain that respectful participation means listening to others too.",
              1,
              "A",
            ],
          ],
          "For example, helping choose a class trip by sharing ideas and listening to classmates.",
          {
            commonErrors: [
              "Naming a decision without explaining participation.",
              "Suggesting pushy or disrespectful ways to share.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l13-c2-q12",
          "challenge",
          4,
          "The class must choose between two charity options for a fundraiser. Answer the questions.",
          [
            [
              "context",
              "Class decision",
              "A fair decision uses evidence, listens to members and explains the choice.",
            ],
            [
              "principle",
              "Participation",
              "Participation includes research, discussion and responsibility.",
            ],
          ],
          [
            [
              "a",
              "Name two ways students could learn about each charity option.",
              1,
              "M",
            ],
            [
              "a",
              "Examples: read reliable information or ask the charity representative.",
              1,
              "A",
            ],
            [
              "b",
              "Explain one way to involve quieter students in the decision.",
              1,
              "M",
            ],
            [
              "b",
              "Example: use a secret ballot or small-group discussion so everyone can speak.",
              1,
              "R",
            ],
          ],
          "(a) Research or ask representatives. (b) Ballots or small groups let quieter students participate.",
          {
            parts: [
              { label: "a", prompt: "Name two research methods.", marks: 2 },
              {
                label: "b",
                prompt: "Explain one way to involve quieter students.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Choosing randomly without information.",
              "Letting loud voices dominate.",
            ],
          },
        ),
        {
          id: "pypss-u1-l13-c2-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Answer the counting questions about community participation.",
          parts: [
            {
              label: "a",
              prompt:
                "A community meeting has 30 members and 12 are young people. How many are adults?",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "There are 4 clean-up teams with 5 students in each. How many students are helping?",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 18 },
              { label: "b", answer: 20 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Participation",
                statement:
                  "Participation is taking part in activities or decisions that affect the community.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Subtract the young people: 30 minus 12 equals 18 adults.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Multiply teams by students: 4 times 5 equals 20 students.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 18 (b) 20",
            commonErrors: [
              "Adding instead of subtracting in part a.",
              "Adding 4 and 5 instead of multiplying.",
            ],
          },
        },
        mcqQ(
          "pypss-u1-l13-c2-q14",
          "challenge",
          "Why is listening to quieter voices important in community decisions?",
          [
            ["a", "Quieter voices are less important"],
            [
              "b",
              "They may have needs others miss, so including them is fairer",
            ],
            ["c", "Only loud voices should count"],
            ["d", "It only slows decisions down"],
          ],
          "b",
          [
            [
              "principle",
              "Inclusive decision-making",
              "Fair participation includes listening to quieter voices.",
            ],
          ],
          [
            [
              "Quiet members may hold needs the group would otherwise miss.",
              1,
              "B",
            ],
          ],
          "**(b)** They may have needs others miss, so including them is fairer",
          ["Letting only confident or loud voices decide."],
        ),
        openQ(
          "pypss-u1-l13-c2-q15",
          "challenge",
          4,
          "Your class wants to improve the playground. Propose two ways to gather everyone's ideas.",
          [
            [
              "context",
              "Gathering ideas",
              "Good participation collects many views before deciding.",
            ],
            [
              "principle",
              "Inclusive participation",
              "Hearing many voices makes decisions fairer.",
            ],
          ],
          [
            [
              "a",
              "Suggest two methods, such as an ideas box or small-group discussion.",
              1,
              "M",
            ],
            [
              "a",
              "Give a second method, such as a vote or asking each person quietly.",
              1,
              "A",
            ],
            [
              "b",
              "Explain why each method helps quieter students share.",
              1,
              "R",
            ],
            [
              "b",
              "Conclude that many ideas lead to better, fairer choices.",
              1,
              "A",
            ],
          ],
          "(a) Ideas box or small groups. (b) These let everyone contribute without pressure.",
          {
            parts: [
              {
                label: "a",
                prompt: "Suggest two ways to gather ideas.",
                marks: 2,
              },
              {
                label: "b",
                prompt: "Explain why they help everyone participate.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Only asking the same few students.",
              "Deciding before hearing ideas.",
            ],
          },
        ),
        mcqQ(
          "pypss-u1-l13-c2-q16",
          "core",
          "After a group decision is made, a good citizen:",
          [
            ["a", "Refuses to accept it and complains"],
            ["b", "Accepts it and helps make it work"],
            ["c", "Ignores it completely"],
            ["d", "Changes it secretly"],
          ],
          "b",
          [
            [
              "principle",
              "Responsibility",
              "After participating, citizens accept the result and act responsibly.",
            ],
          ],
          [
            [
              "Accepting the group's decision and helping shows responsibility.",
              1,
              "B",
            ],
          ],
          "**(b)** Accepts it and helps make it work",
          ["Refusing to accept a fair group decision."],
        ),
      ],
    },
  ],
};

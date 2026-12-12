import type { Lesson } from "../../../types.ts";
import { mcqQ, openQ, P } from "../helpers.ts";

export const lesson11: Lesson = {
  id: "pypss-u1-lesson-1-1",
  code: "1-1",
  title: "Who Am I? Identity and Belonging",
  goal: "I CAN describe my personal identity, the roles people play in families and communities, and why belonging matters.",
  standards: [
    "PYP Social Studies: People and cultures",
    "PYP transdisciplinary theme: Who We Are",
    "PYP approaches to learning: Social",
  ],
  vocabulary: [
    {
      term: "Identity",
      definition:
        "The combination of who a person is, what they value, and the groups they belong to.",
    },
    {
      term: "Family",
      definition:
        "A group of people connected by birth, care, marriage or chosen bonds.",
    },
    {
      term: "Community",
      definition:
        "People who share a place, interests, traditions or a sense of belonging.",
    },
    {
      term: "Role",
      definition:
        "The part a person plays in a group, such as caregiver, learner, friend or helper.",
    },
    {
      term: "Belonging",
      definition: "Feeling accepted and connected to a group or place.",
    },
    {
      term: "Diversity",
      definition:
        "The many different ways people can look, live, think and belong.",
    },
  ],
  concepts: [
    {
      id: "pypss-u1-personal-identity",
      title: "Personal identity",
      skill:
        "Describe the personal, family and community influences that shape identity and explain how identity can change.",
      lesson: {
        sections: [
          {
            heading: "What makes me, me?",
            body: "**Identity** is bigger than a name. It includes our feelings, talents, beliefs, family stories, language, food, celebrations and the places we call home. Two students may look similar but have very different identities because their experiences are different.",
          },
          {
            heading: "Identity can grow and change",
            body: "As children grow, new interests, friendships and experiences shape identity. Someone who loved painting at five may become a keen scientist at ten. Identity is not fixed; it is a story that continues.",
          },
          {
            heading: "Respecting identity",
            body: "We learn about others by listening and asking kind questions. We should not assume someone's identity from appearance. Respect means valuing different identities while also noticing shared hopes, such as wanting to feel safe and happy.",
          },
        ],
        keyFormulas: [
          {
            name: "Identity",
            statement:
              "Who I am = my experiences + my values + my relationships + my community",
          },
          {
            name: "Respect",
            statement:
              "Learn about people before judging them; value differences and similarities.",
          },
        ],
        workedExample: {
          problem:
            "A new student says they feel different because they speak two languages at home. How can the class help them feel they belong?",
          solution:
            "Invite them to share a word or story from home if they want to, learn how to pronounce their name correctly, and create routines where every child's strengths are valued.",
        },
      },
      questions: [
        mcqQ(
          "pypss-u1-l11-c1-q1",
          "foundation",
          "Which statement best describes identity?",
          [
            { id: "a", text: "Only the clothes a person wears" },
            {
              id: "b",
              text: "A combination of who I am, what I value and groups I belong to",
            },
            { id: "c", text: "A list of rules for behaving" },
            { id: "d", text: "The place where a person was born" },
          ],
          "b",
          [
            P(
              "definition",
              "Identity",
              "Identity includes personal qualities, values, experiences and group membership.",
            ),
          ],
          [
            {
              reasoning:
                "Identity is made up of many parts, not just appearance or birthplace.",
              marks: 1,
              markCode: "B",
            },
          ],
          "**(b)** A combination of who I am, what I value and groups I belong to",
          ["Choosing a single surface feature such as clothes or birthplace."],
        ),
        openQ(
          "pypss-u1-l11-c1-q2",
          "core",
          3,
          "Describe three things that can shape a person's identity.",
          [
            P(
              "principle",
              "Sources of identity",
              "Identity is shaped by personal experiences, relationships and cultural or community influences.",
            ),
          ],
          [
            {
              reasoning:
                "Name one personal influence, such as interests, talents, feelings or goals.",
              marks: 1,
              markCode: "M",
            },
            {
              reasoning:
                "Name one relationship influence, such as family, friends or teachers.",
              marks: 1,
              markCode: "M",
            },
            {
              reasoning:
                "Name one community or cultural influence, such as language, food, celebrations or place.",
              marks: 1,
              markCode: "A",
            },
          ],
          "Any three suitable influences, for example talents, family stories, language, friends or community traditions.",
          {
            commonErrors: [
              "Repeating the same kind of influence three times.",
              "Listing facts without explaining how they shape identity.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l11-c1-q3",
          "challenge",
          4,
          "Explain how a person's identity can change over time, and give one way classmates can respect those changes.",
          [
            P(
              "principle",
              "Identity development",
              "New experiences, relationships and reflections can change how a person understands themselves.",
            ),
            P(
              "context",
              "Respect",
              "Respect means accepting changing identities and valuing people as they are now.",
            ),
          ],
          [
            {
              reasoning:
                "Identity changes through new experiences such as learning a skill, moving or meeting new people.",
              marks: 1,
              markCode: "M",
            },
            {
              reasoning:
                "Reflection helps: a person notices what matters to them and adjusts their self-understanding.",
              marks: 1,
              markCode: "M",
            },
            {
              reasoning:
                "Give a concrete respectful action, such as using a new name or interest without teasing.",
              marks: 1,
              markCode: "R",
            },
            {
              reasoning:
                "Conclude that change is normal and respectful classmates support rather than judge it.",
              marks: 1,
              markCode: "A",
            },
          ],
          "Identity changes through experiences and reflection; classmates can respect it by listening and accepting new interests or names.",
          {
            commonErrors: [
              "Saying identity never changes.",
              "Giving a rule without linking it to identity change.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l11-c1-q4",
          "challenge",
          8,
          "Read the extract about Maya and answer the questions.",
          [
            P(
              "context",
              "Identity across contexts",
              "People express different parts of identity at home, school and in their community.",
            ),
            P(
              "principle",
              "Belonging",
              "Belonging grows when people feel safe, valued and able to participate.",
            ),
          ],
          [
            {
              part: "a",
              reasoning:
                "Identify two parts of Maya's identity shown in the extract.",
              marks: 1,
              markCode: "M",
            },
            {
              part: "a",
              reasoning:
                "Give two accurate examples, such as family caregiver, Arabic speaker, artist or footballer.",
              marks: 1,
              markCode: "A",
            },
            {
              part: "b",
              reasoning:
                "Explain why feeling unsure about football may affect Maya's sense of belonging.",
              marks: 1,
              markCode: "M",
            },
            {
              part: "b",
              reasoning:
                "Connect fear of laughter to feeling unsafe or unwelcome, not to lack of ability.",
              marks: 1,
              markCode: "R",
            },
            {
              part: "c",
              reasoning:
                "Suggest two classroom actions that could help Maya belong.",
              marks: 1,
              markCode: "M",
            },
            {
              part: "c",
              reasoning:
                "Actions should be specific, such as teammates encouraging rather than laughing.",
              marks: 1,
              markCode: "M",
            },
            {
              part: "c",
              reasoning:
                "Explain how these actions respect Maya's identity and interests.",
              marks: 1,
              markCode: "R",
            },
            {
              part: "c",
              reasoning:
                "Conclude that belonging is strengthened when differences are met with support.",
              marks: 1,
              markCode: "A",
            },
          ],
          "(a) Caregiver, Arabic speaker, artist, footballer. (b) Laughter may make her feel unsafe. (c) Encourage, include and value her interests so she feels accepted.",
          {
            extract: {
              title: "Maya's first week",
              author: "Written for Akademik Space",
              text: "Maya just moved to a new school. At home she helps care for her grandmother and speaks Arabic with her family. At school she loves drawing and wants to join the football team, but she is unsure because some students laugh when she misses a pass.",
            },
            parts: [
              {
                label: "a",
                prompt:
                  "Identify two parts of Maya's identity from the extract.",
                marks: 2,
              },
              {
                label: "b",
                prompt:
                  "Explain why Maya might feel she does not fully belong at football practice.",
                marks: 2,
              },
              {
                label: "c",
                prompt:
                  "Suggest two ways the class can help Maya belong and explain why each helps.",
                marks: 4,
              },
            ],
            commonErrors: [
              "Treating identity as fixed or judging Maya's ability instead of the social response.",
              "Giving vague advice such as 'be nice' without explaining its effect.",
            ],
          },
        ),
        mcqQ(
          "pypss-u1-l11-c1-q5",
          "foundation",
          "Which of these is part of a person's identity?",
          [
            { id: "a", text: "The colour of their shoes" },
            { id: "b", text: "Their talents, values and relationships" },
            { id: "c", text: "Today's weather" },
            { id: "d", text: "How tall they are right now" },
          ],
          "b",
          [
            P(
              "definition",
              "Identity",
              "Identity includes personal qualities, values, experiences and group membership.",
            ),
          ],
          [
            {
              reasoning:
                "Identity is made of talents, values and relationships, not just appearance or weather.",
              marks: 1,
              markCode: "B",
            },
          ],
          "**(b)** Their talents, values and relationships",
          ["Choosing a surface detail such as shoe colour or weather."],
        ),
        mcqQ(
          "pypss-u1-l11-c1-q6",
          "foundation",
          "How can a person's identity change?",
          [
            { id: "a", text: "It can never change" },
            {
              id: "b",
              text: "New experiences and friendships can create new interests",
            },
            { id: "c", text: "Only a new name changes identity" },
            { id: "d", text: "Identity is fixed at birth" },
          ],
          "b",
          [
            P(
              "principle",
              "Identity development",
              "New experiences, relationships and reflection can change how a person understands themselves.",
            ),
          ],
          [
            {
              reasoning:
                "Identity grows as people learn skills, meet people and reflect on what matters to them.",
              marks: 1,
              markCode: "B",
            },
          ],
          "**(b)** New experiences and friendships can create new interests",
          ["Believing identity is fixed and cannot grow."],
        ),
        mcqQ(
          "pypss-u1-l11-c1-q7",
          "core",
          "What is the best way to learn about a classmate's identity?",
          [
            { id: "a", text: "Guess from how they look" },
            {
              id: "b",
              text: "Ask respectful questions and listen to their answers",
            },
            { id: "c", text: "Copy what they do" },
            { id: "d", text: "Ignore them completely" },
          ],
          "b",
          [
            P(
              "principle",
              "Respectful inquiry",
              "Respect means listening and asking kind questions instead of judging from appearance.",
            ),
          ],
          [
            {
              reasoning:
                "Asking kind questions and listening lets people share their own identity rather than being judged.",
              marks: 1,
              markCode: "B",
            },
          ],
          "**(b)** Ask respectful questions and listen to their answers",
          ["Assuming identity from appearance or ignoring the person."],
        ),
        mcqQ(
          "pypss-u1-l11-c1-q8",
          "core",
          "Two students look similar but have very different identities. Why?",
          [
            {
              id: "a",
              text: "Identity includes experiences, values and relationships",
            },
            { id: "b", text: "They must be the same person" },
            { id: "c", text: "Appearance decides identity" },
            { id: "d", text: "Only family decides identity" },
          ],
          "a",
          [
            P(
              "definition",
              "Identity",
              "Identity is the combination of who a person is, what they value and the groups they belong to.",
            ),
          ],
          [
            {
              reasoning:
                "Identity is built from experiences and values, so similar looks can hide very different lives.",
              marks: 1,
              markCode: "B",
            },
          ],
          "**(a)** Identity includes experiences, values and relationships",
          ["Thinking appearance alone defines identity."],
        ),
        openQ(
          "pypss-u1-l11-c1-q9",
          "foundation",
          2,
          "Name two things that are part of your identity.",
          [
            P(
              "definition",
              "Identity",
              "Identity includes personal qualities, values, experiences and group membership.",
            ),
          ],
          [
            {
              reasoning:
                "Name one personal part of identity, such as a talent, interest or feeling.",
              marks: 1,
              markCode: "M",
            },
            {
              reasoning:
                "Name a second part, such as family, language, community or a value.",
              marks: 1,
              markCode: "A",
            },
          ],
          "Any two suitable parts, for example talents, family, language, friends or community traditions.",
          {
            commonErrors: [
              "Naming only one thing.",
              "Listing random facts with no link to identity.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l11-c1-q10",
          "core",
          3,
          "Explain how both family and community can shape a person's identity.",
          [
            P(
              "principle",
              "Sources of identity",
              "Identity is shaped by personal experiences, relationships and cultural or community influences.",
            ),
          ],
          [
            {
              reasoning:
                "Explain one way family shapes identity, such as language, stories or caring roles.",
              marks: 1,
              markCode: "M",
            },
            {
              reasoning:
                "Explain one way community shapes identity, such as celebrations, place or shared rules.",
              marks: 1,
              markCode: "M",
            },
            {
              reasoning:
                "Conclude that identity is a mix of personal, family and community influences.",
              marks: 1,
              markCode: "A",
            },
          ],
          "Family and community both pass on language, values and traditions, which become part of who a person is.",
          {
            commonErrors: [
              "Only describing family or only community.",
              "Listing influences without explaining their effect.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l11-c1-q11",
          "core",
          3,
          "Describe one way your identity might change as you grow up, and explain why that change is normal.",
          [
            P(
              "principle",
              "Identity development",
              "New experiences and reflection can change how a person understands themselves.",
            ),
          ],
          [
            {
              reasoning:
                "Name a likely change, such as a new interest, skill or friendship.",
              marks: 1,
              markCode: "M",
            },
            {
              reasoning:
                "Explain that change happens because people keep learning and experiencing new things.",
              marks: 1,
              markCode: "M",
            },
            {
              reasoning:
                "Conclude that growing and changing is a normal part of identity.",
              marks: 1,
              markCode: "A",
            },
          ],
          "Identity can change through new interests and experiences; this is normal because people keep growing.",
          {
            commonErrors: [
              "Saying identity never changes.",
              "Describing change without explaining why it happens.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l11-c1-q12",
          "challenge",
          4,
          "A student moves to a new school and feels different from everyone. Answer the questions.",
          [
            P(
              "context",
              "New beginnings",
              "Moving places can make identity feel uncertain before new belonging grows.",
            ),
            P(
              "principle",
              "Belonging",
              "Belonging grows when people feel safe, valued and able to participate.",
            ),
          ],
          [
            {
              part: "a",
              reasoning:
                "Name two parts of identity a new student might feel unsure about.",
              marks: 1,
              markCode: "M",
            },
            {
              part: "a",
              reasoning:
                "Give two accurate examples, such as language, friends, interests or routines.",
              marks: 1,
              markCode: "A",
            },
            {
              part: "b",
              reasoning:
                "Explain why feeling different can be hard before belonging grows.",
              marks: 1,
              markCode: "R",
            },
            {
              part: "b",
              reasoning:
                "Conclude that time, kindness and shared activities help identity and belonging grow.",
              marks: 1,
              markCode: "A",
            },
          ],
          "(a) Language, friends, interests or routines. (b) Feeling different can feel unsafe; kindness and time help belonging grow.",
          {
            parts: [
              {
                label: "a",
                prompt:
                  "Name two parts of identity a new student might feel unsure about.",
                marks: 2,
              },
              {
                label: "b",
                prompt:
                  "Explain why feeling different can be hard, and what helps.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Saying the student should change who they are.",
              "Ignoring the role of classmates' kindness.",
            ],
          },
        ),
        {
          id: "pypss-u1-l11-c1-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Answer the counting questions about identity.",
          parts: [
            {
              label: "a",
              prompt:
                "How many of these are parts of identity: name, talent, family story, favourite colour?",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "A child speaks 2 languages at home and 1 at school. How many languages in total?",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 3 },
              { label: "b", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Identity",
                statement:
                  "Identity includes personal qualities, values, experiences and group membership.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Name, talent and family story are identity; favourite colour is not.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Add the languages: 2 at home plus 1 at school equals 3.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 3 (b) 3",
            commonErrors: [
              "Counting favourite colour as identity.",
              "Forgetting to add the languages together.",
            ],
          },
        },
        mcqQ(
          "pypss-u1-l11-c1-q14",
          "challenge",
          'A classmate says, "You can\'t be good at art because you are shy." What is the best response?',
          [
            { id: "a", text: "Agree, because shy people cannot do art" },
            {
              id: "b",
              text: "Disagree, because identity includes many talents and shyness does not limit ability",
            },
            { id: "c", text: "Laugh at them" },
            { id: "d", text: "Ignore them and say nothing" },
          ],
          "b",
          [
            P(
              "principle",
              "Respecting identity",
              "We should not judge someone's abilities or identity from a single trait.",
            ),
          ],
          [
            {
              reasoning:
                "Talents come in many forms, and one personality trait does not decide what a person can do.",
              marks: 1,
              markCode: "B",
            },
          ],
          "**(b)** Disagree, because identity includes many talents and shyness does not limit ability",
          ["Accepting a stereotype or staying silent."],
        ),
        openQ(
          "pypss-u1-l11-c1-q15",
          "challenge",
          4,
          "A new student speaks a different language at home and feels unsure at school. Plan how the class can help them belong.",
          [
            P(
              "context",
              "Welcoming newcomers",
              "New students may feel unsure when language and routines differ.",
            ),
            P(
              "principle",
              "Belonging",
              "Belonging grows when people feel safe, valued and able to participate.",
            ),
          ],
          [
            {
              part: "a",
              reasoning:
                "Suggest two welcoming actions, such as learning their name or inviting them to join activities.",
              marks: 1,
              markCode: "M",
            },
            {
              part: "a",
              reasoning:
                "Give a second action, such as pairing them with a buddy or sharing about home kindly.",
              marks: 1,
              markCode: "A",
            },
            {
              part: "b",
              reasoning:
                "Explain how these actions show respect for the student's identity.",
              marks: 1,
              markCode: "R",
            },
            {
              part: "b",
              reasoning:
                "Conclude that welcoming actions help the student feel safe and valued.",
              marks: 1,
              markCode: "A",
            },
          ],
          "(a) Learn their name, invite them to join, use a buddy. (b) These actions show their identity and language are valued, which builds belonging.",
          {
            parts: [
              {
                label: "a",
                prompt: "Suggest two welcoming actions.",
                marks: 2,
              },
              {
                label: "b",
                prompt: "Explain why these actions help the student belong.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Suggesting actions that single the student out unkindly.",
              "Forgetting to link actions to belonging.",
            ],
          },
        ),
        mcqQ(
          "pypss-u1-l11-c1-q16",
          "core",
          "Which statement best shows respect for someone's identity?",
          [
            { id: "a", text: "Mock their traditions" },
            {
              id: "b",
              text: "Use their name correctly and listen when they share about home",
            },
            { id: "c", text: "Assume what they like without asking" },
            { id: "d", text: "Tell them to be exactly like everyone else" },
          ],
          "b",
          [
            P(
              "principle",
              "Respect",
              "Respect means valuing different identities while listening and learning.",
            ),
          ],
          [
            {
              reasoning:
                "Using names correctly and listening honours who a person is.",
              marks: 1,
              markCode: "B",
            },
          ],
          "**(b)** Use their name correctly and listen when they share about home",
          ["Mocking, assuming or demanding sameness."],
        ),
      ],
    },
    {
      id: "pypss-u1-families-communities",
      title: "Families, roles and communities",
      skill:
        "Identify family and community roles, explain how groups cooperate, and describe rules that keep communities fair.",
      lesson: {
        sections: [
          {
            heading: "Families come in many forms",
            body: "Families may include parents, grandparents, siblings, aunts, uncles, cousins, guardians or chosen people who care for one another. What matters is care, responsibility and belonging, not a single family shape.",
          },
          {
            heading: "Roles help groups work",
            body: "In families and communities, people take **roles**: someone cooks, someone teaches, someone fixes things, someone listens. Roles can change as needs change. Sharing roles fairly helps everyone feel useful and respected.",
          },
          {
            heading: "Rules and responsibilities",
            body: "Communities need rules so people can live safely together. Rules should be fair, explained clearly and applied with kindness. Citizens also have **responsibilities**, such as helping, keeping shared spaces clean and respecting others' rights.",
          },
        ],
        keyFormulas: [
          {
            name: "Group cooperation",
            statement:
              "Clear roles + fair rules + shared responsibility = a strong community",
          },
          {
            name: "Rights and responsibilities",
            statement:
              "Rights are what we may do; responsibilities are what we should do to help others.",
          },
        ],
        workedExample: {
          problem:
            "A class is planning a garden. What roles and rules would help the project succeed?",
          solution:
            "Choose roles such as planner, gardener, water carrier and recorder. Agree rules like taking turns, asking before picking flowers and cleaning tools. Review the rules if someone feels left out.",
        },
      },
      questions: [
        mcqQ(
          "pypss-u1-l11-c2-q1",
          "foundation",
          "Which is an example of a community role?",
          [
            { id: "a", text: "Being the only person who may speak" },
            { id: "b", text: "Helping keep a shared garden tidy" },
            { id: "c", text: "Never listening to classmates" },
            { id: "d", text: "Taking all the best supplies" },
          ],
          "b",
          [
            P(
              "definition",
              "Role",
              "A role is the part a person plays in helping a group work.",
            ),
          ],
          [
            {
              reasoning:
                "Keeping a shared garden tidy is a helpful role in a community.",
              marks: 1,
              markCode: "B",
            },
          ],
          "**(b)** Helping keep a shared garden tidy",
          ["Confusing a role with a right to control others."],
        ),
        openQ(
          "pypss-u1-l11-c2-q2",
          "core",
          3,
          "Describe three roles that people might have in a family or classroom community.",
          [
            P(
              "definition",
              "Roles",
              "Roles are the jobs or parts people play to help a group function.",
            ),
          ],
          [
            {
              reasoning:
                "Name a care role, such as helping a younger sibling or caring for a pet.",
              marks: 1,
              markCode: "M",
            },
            {
              reasoning:
                "Name a learning role, such as teacher, learner, helper or question-asker.",
              marks: 1,
              markCode: "M",
            },
            {
              reasoning:
                "Name a maintenance or service role, such as cleaning, cooking or keeping shared spaces safe.",
              marks: 1,
              markCode: "A",
            },
          ],
          "Examples: caregiver, student, helper, cook, cleaner, teacher, friend or safety monitor.",
          {
            commonErrors: [
              "Listing jobs without linking them to helping the group.",
              "Assuming roles are fixed forever.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l11-c2-q3",
          "challenge",
          4,
          "Explain why fair rules are important in a community, using an example from home or school.",
          [
            P(
              "principle",
              "Fair rules",
              "Fair rules protect rights, prevent harm and help people cooperate.",
            ),
            P(
              "context",
              "Example",
              "A strong answer uses a concrete rule and explains its effect.",
            ),
          ],
          [
            {
              reasoning:
                "Fair rules make expectations clear so people know what is acceptable.",
              marks: 1,
              markCode: "M",
            },
            {
              reasoning:
                "Give an example rule, such as sharing toys or taking turns on equipment.",
              marks: 1,
              markCode: "M",
            },
            {
              reasoning:
                "Explain how the rule protects a right, such as safety or access for everyone.",
              marks: 1,
              markCode: "R",
            },
            {
              reasoning:
                "Conclude that fair rules support trust and belonging.",
              marks: 1,
              markCode: "A",
            },
          ],
          "Fair rules clarify expectations and protect everyone's rights; for example, turn-taking lets all students use equipment safely.",
          {
            commonErrors: [
              "Listing rules without explaining fairness or effect.",
              "Suggesting rules that favour one group only.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l11-c2-q4",
          "challenge",
          8,
          "A class must decide who will help at the school fair. Some students say only the 'best' helpers should be chosen, while others say everyone should have a chance to contribute.",
          [
            P(
              "principle",
              "Inclusive participation",
              "Communities are stronger when many members contribute according to their abilities and interests.",
            ),
            P(
              "context",
              "Fairness",
              "Fairness does not always mean identical tasks; it means everyone has a meaningful chance to help.",
            ),
          ],
          [
            {
              part: "a",
              reasoning: "Identify two possible roles at the school fair.",
              marks: 1,
              markCode: "M",
            },
            {
              part: "a",
              reasoning:
                "Give two accurate examples, such as greeter, cashier, artist or clean-up helper.",
              marks: 1,
              markCode: "A",
            },
            {
              part: "b",
              reasoning:
                "Explain why choosing only the 'best' helpers could harm the community.",
              marks: 1,
              markCode: "M",
            },
            {
              part: "b",
              reasoning:
                "Connect exclusion to missed talents, hurt feelings or unequal belonging.",
              marks: 1,
              markCode: "R",
            },
            {
              part: "c",
              reasoning: "Propose two fair ways to involve everyone.",
              marks: 1,
              markCode: "M",
            },
            {
              part: "c",
              reasoning:
                "Methods could include interest surveys, rotating roles or paired tasks.",
              marks: 1,
              markCode: "M",
            },
            {
              part: "c",
              reasoning:
                "Explain how the methods match tasks to strengths while remaining inclusive.",
              marks: 1,
              markCode: "R",
            },
            {
              part: "c",
              reasoning:
                "Evaluate that fairness includes support so no one is set up to fail.",
              marks: 1,
              markCode: "A",
            },
          ],
          "(a) Greeter, cashier, artist, clean-up helper. (b) Exclusion wastes talent and weakens belonging. (c) Survey interests, rotate roles and pair students with support.",
          {
            parts: [
              {
                label: "a",
                prompt: "Identify two roles students could take at the fair.",
                marks: 2,
              },
              {
                label: "b",
                prompt:
                  "Explain one reason the 'best helpers only' idea could be unfair.",
                marks: 2,
              },
              {
                label: "c",
                prompt:
                  "Propose two fair ways to involve everyone and evaluate their effectiveness.",
                marks: 4,
              },
            ],
            commonErrors: [
              "Assuming fair means everyone does exactly the same job.",
              "Suggesting selection without considering support or interest.",
            ],
          },
        ),
        mcqQ(
          "pypss-u1-l11-c2-q5",
          "foundation",
          "Which is an example of a family?",
          [
            { id: "a", text: "Only people who look alike" },
            {
              id: "b",
              text: "People connected by care, birth or chosen bonds",
            },
            { id: "c", text: "Only brothers and sisters" },
            { id: "d", text: "Only adults" },
          ],
          "b",
          [
            P(
              "definition",
              "Family",
              "A family is a group of people connected by birth, care, marriage or chosen bonds.",
            ),
          ],
          [
            {
              reasoning:
                "Families come in many forms; care and belonging matter more than looks or who is included.",
              marks: 1,
              markCode: "B",
            },
          ],
          "**(b)** People connected by care, birth or chosen bonds",
          ["Thinking families must look alike or have one shape."],
        ),
        mcqQ(
          "pypss-u1-l11-c2-q6",
          "foundation",
          "A role in a family or community is:",
          [
            { id: "a", text: "The part a person plays to help the group work" },
            { id: "b", text: "A prize for winning" },
            { id: "c", text: "A rule for behaving" },
            { id: "d", text: "A place to live" },
          ],
          "a",
          [
            P(
              "definition",
              "Role",
              "A role is the part a person plays in a group, such as caregiver, learner or helper.",
            ),
          ],
          [
            {
              reasoning:
                "Roles are jobs or parts people play, like cooking, teaching or cleaning.",
              marks: 1,
              markCode: "B",
            },
          ],
          "**(a)** The part a person plays to help the group work",
          ["Confusing a role with a rule or a prize."],
        ),
        mcqQ(
          "pypss-u1-l11-c2-q7",
          "core",
          "Why are fair rules important in a family or community?",
          [
            { id: "a", text: "Rules are only for punishment" },
            {
              id: "b",
              text: "Fair rules help everyone know what is expected and stay safe",
            },
            { id: "c", text: "Rules are not needed at all" },
            { id: "d", text: "Only adults should make rules" },
          ],
          "b",
          [
            P(
              "principle",
              "Fair rules",
              "Fair rules protect rights, prevent harm and help people cooperate.",
            ),
          ],
          [
            {
              reasoning:
                "Clear fair rules make expectations known and keep everyone safe and respected.",
              marks: 1,
              markCode: "B",
            },
          ],
          "**(b)** Fair rules help everyone know what is expected and stay safe",
          ["Thinking rules exist only to punish."],
        ),
        mcqQ(
          "pypss-u1-l11-c2-q8",
          "core",
          "Which shows shared responsibility in a community?",
          [
            { id: "a", text: "Leaving shared spaces messy" },
            {
              id: "b",
              text: "Taking turns and helping keep common areas clean",
            },
            { id: "c", text: "Taking all the best supplies" },
            { id: "d", text: "Ignoring problems" },
          ],
          "b",
          [
            P(
              "definition",
              "Responsibility",
              "A responsibility is something a person should do to help themselves and others.",
            ),
          ],
          [
            {
              reasoning:
                "Taking turns and tidying shared spaces helps everyone and shows responsibility.",
              marks: 1,
              markCode: "B",
            },
          ],
          "**(b)** Taking turns and helping keep common areas clean",
          ["Choosing selfish or careless behaviour."],
        ),
        openQ(
          "pypss-u1-l11-c2-q9",
          "foundation",
          2,
          "Name two roles people might have in your family or class.",
          [
            P(
              "definition",
              "Role",
              "A role is the part a person plays in a group, such as caregiver, learner or helper.",
            ),
          ],
          [
            {
              reasoning:
                "Name one role, such as caregiver, student, friend or helper.",
              marks: 1,
              markCode: "M",
            },
            {
              reasoning:
                "Name a second different role, such as cook, cleaner or safety monitor.",
              marks: 1,
              markCode: "A",
            },
          ],
          "Examples: caregiver, student, friend, helper, cook, cleaner or teacher.",
          {
            commonErrors: [
              "Naming only one role.",
              "Listing jobs without linking them to helping the group.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l11-c2-q10",
          "core",
          3,
          "Explain why sharing roles fairly helps a family or group work well.",
          [
            P(
              "principle",
              "Group cooperation",
              "Clear roles, fair rules and shared responsibility make a strong community.",
            ),
          ],
          [
            {
              reasoning:
                "Fair sharing means everyone contributes and no one is overloaded.",
              marks: 1,
              markCode: "M",
            },
            {
              reasoning:
                "People feel useful and respected when their role is valued.",
              marks: 1,
              markCode: "M",
            },
            {
              reasoning:
                "Conclude that shared roles build trust and cooperation.",
              marks: 1,
              markCode: "A",
            },
          ],
          "Sharing roles fairly spreads work evenly, makes people feel valued and helps the group succeed together.",
          {
            commonErrors: [
              "Saying one person should do everything.",
              "Ignoring feelings of fairness.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l11-c2-q11",
          "core",
          3,
          "Describe one rule in your home or school that keeps people safe, and explain why it is fair.",
          [
            P(
              "context",
              "Safety rules",
              "Rules protect safety, rights and shared spaces.",
            ),
            P(
              "principle",
              "Fairness",
              "Fair rules treat people equally and respect everyone's needs.",
            ),
          ],
          [
            {
              reasoning:
                "Name a real rule, such as walking in corridors or taking turns.",
              marks: 1,
              markCode: "M",
            },
            {
              reasoning: "Explain what harm the rule prevents.",
              marks: 1,
              markCode: "M",
            },
            {
              reasoning: "Explain why the rule is fair to everyone.",
              marks: 1,
              markCode: "A",
            },
          ],
          "For example, walking inside protects everyone from falls; it is fair because it applies to all students equally.",
          {
            commonErrors: [
              "Naming a rule without explaining its purpose.",
              "Choosing a rule that favours only one group.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l11-c2-q12",
          "challenge",
          4,
          "The class is planning a clean-up day, but some students say it is not their job. Answer the questions.",
          [
            P(
              "context",
              "Shared spaces",
              "Classrooms and playgrounds belong to everyone, so everyone shares the work.",
            ),
            P(
              "principle",
              "Responsibility",
              "Responsibilities are what we should do to help the group.",
            ),
          ],
          [
            {
              part: "a",
              reasoning:
                "Name one responsibility students have in their classroom.",
              marks: 1,
              markCode: "M",
            },
            {
              part: "a",
              reasoning:
                "Give an example such as tidying, helping or keeping shared areas clean.",
              marks: 1,
              markCode: "A",
            },
            {
              part: "b",
              reasoning:
                "Explain why a shared clean-up is fairer than only some students helping.",
              marks: 1,
              markCode: "R",
            },
            {
              part: "b",
              reasoning:
                "Conclude that everyone benefits from clean spaces and shared effort.",
              marks: 1,
              markCode: "A",
            },
          ],
          "(a) Tidying, helping or keeping spaces clean. (b) Everyone uses the space, so everyone should help keep it clean.",
          {
            parts: [
              {
                label: "a",
                prompt:
                  "Name one responsibility students have in their classroom.",
                marks: 2,
              },
              {
                label: "b",
                prompt:
                  "Explain why everyone helping is fairer than some helping.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Saying cleaning is only the teacher's job.",
              "Ignoring that everyone shares the space.",
            ],
          },
        ),
        {
          id: "pypss-u1-l11-c2-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Answer the counting questions about families and roles.",
          parts: [
            {
              label: "a",
              prompt:
                "A family has 2 parents, 1 grandparent and 2 children. How many people are in the family?",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "A class of 20 students shares 4 jobs equally. How many students per job?",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 5 },
              { label: "b", answer: 5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Group cooperation",
                statement:
                  "Clear roles and shared responsibility make a strong community.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Add the family members: 2 + 1 + 2 = 5.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Share the jobs: 20 divided by 4 equals 5 students per job.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 5 (b) 5",
            commonErrors: [
              "Forgetting to add all family members.",
              "Dividing 4 by 20 instead of 20 by 4.",
            ],
          },
        },
        mcqQ(
          "pypss-u1-l11-c2-q14",
          "challenge",
          "Some students always get picked first for jobs in class. What is the fairest fix?",
          [
            { id: "a", text: "Let only confident students choose" },
            { id: "b", text: "Rotate roles so everyone gets a chance" },
            { id: "c", text: "Choose students by height" },
            { id: "d", text: "Let the teacher do every job" },
          ],
          "b",
          [
            P(
              "principle",
              "Fair participation",
              "Fairness gives everyone a meaningful chance to contribute.",
            ),
          ],
          [
            {
              reasoning:
                "Rotating roles spreads opportunities and prevents the same few students always winning.",
              marks: 1,
              markCode: "B",
            },
          ],
          "**(b)** Rotate roles so everyone gets a chance",
          ["Choosing by confidence or height is unfair."],
        ),
        openQ(
          "pypss-u1-l11-c2-q15",
          "challenge",
          4,
          "The school fair needs helpers. Decide how to choose helpers fairly.",
          [
            P(
              "principle",
              "Inclusive participation",
              "Communities are stronger when many members contribute.",
            ),
            P(
              "context",
              "Fairness",
              "Fairness means everyone has a meaningful chance to help.",
            ),
          ],
          [
            {
              part: "a",
              reasoning:
                "Suggest two fair ways to choose helpers, such as interest surveys or rotating roles.",
              marks: 1,
              markCode: "M",
            },
            {
              part: "a",
              reasoning:
                "Give a second fair method, such as pairing students or asking for volunteers kindly.",
              marks: 1,
              markCode: "A",
            },
            {
              part: "b",
              reasoning: "Explain why each method gives everyone a chance.",
              marks: 1,
              markCode: "R",
            },
            {
              part: "b",
              reasoning:
                "Conclude that fair methods build trust and shared belonging.",
              marks: 1,
              markCode: "A",
            },
          ],
          "(a) Interest surveys, rotation or pairing. (b) These give every student a chance and value different strengths.",
          {
            parts: [
              {
                label: "a",
                prompt: "Suggest two fair ways to choose helpers.",
                marks: 2,
              },
              {
                label: "b",
                prompt: "Explain why your methods are fair.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Letting only the 'best' students choose.",
              "Forgetting to explain why the method is fair.",
            ],
          },
        ),
        mcqQ(
          "pypss-u1-l11-c2-q16",
          "core",
          "A right is:",
          [
            {
              id: "a",
              text: "Something every person deserves, like safety and education",
            },
            { id: "b", text: "A reward for good behaviour only" },
            { id: "c", text: "A rule for one person" },
            { id: "d", text: "A secret privilege" },
          ],
          "a",
          [
            P(
              "definition",
              "Right",
              "A right is something every person should be able to have or do, such as safety or education.",
            ),
          ],
          [
            {
              reasoning:
                "Rights belong to everyone and protect basic needs like safety and learning.",
              marks: 1,
              markCode: "B",
            },
          ],
          "**(a)** Something every person deserves, like safety and education",
          ["Thinking rights are rewards or apply to only some people."],
        ),
      ],
    },
  ],
};

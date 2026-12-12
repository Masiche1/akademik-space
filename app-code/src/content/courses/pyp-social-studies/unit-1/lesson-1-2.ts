import type { Lesson } from "../../../types.ts";
import { mcqQ, openQ } from "../helpers.ts";

export const lesson12: Lesson = {
  id: "pypss-u1-lesson-1-2",
  code: "1-2",
  title: "Diversity and Cultural Traditions",
  goal: "I CAN recognise cultural diversity, describe traditions and celebrations, and explain how respect builds inclusive communities.",
  standards: [
    "PYP Social Studies: People and cultures",
    "PYP transdisciplinary theme: Who We Are",
    "PYP approaches to learning: Social",
  ],
  vocabulary: [
    {
      term: "Culture",
      definition:
        "The shared ways of life, beliefs, food, language, art and traditions of a group.",
    },
    {
      term: "Tradition",
      definition:
        "A custom or practice passed down through families or communities.",
    },
    {
      term: "Celebration",
      definition:
        "A special event marking an important day, belief, season or achievement.",
    },
    {
      term: "Inclusion",
      definition:
        "Making sure every person feels welcome, valued and able to take part.",
    },
    {
      term: "Perspective",
      definition:
        "The way a person sees and understands an event based on their experiences.",
    },
    {
      term: "Respect",
      definition:
        "Treating people and their cultures with care, fairness and curiosity.",
    },
  ],
  concepts: [
    {
      id: "pypss-u1-cultural-diversity",
      title: "Cultural diversity",
      skill:
        "Identify similarities and differences across cultures and explain why diverse perspectives enrich communities.",
      lesson: {
        sections: [
          {
            heading: "Many ways of living",
            body: "Cultures shape how people greet each other, prepare food, tell stories, celebrate and solve problems. A class may include students who speak different languages, eat different foods and observe different festivals. These differences are not better or worse; they are different ways of being human.",
          },
          {
            heading: "Similarities connect us",
            body: "Beneath differences, people share needs and hopes: safety, friendship, family, learning and celebration. Looking for both **differences** and **similarities** helps us understand people without judging them.",
          },
          {
            heading: "Curiosity before judgement",
            body: "When we meet someone new, asking questions kindly shows respect. We should not copy cultures carelessly or treat them as costumes; we learn about traditions because they matter to people.",
          },
        ],
        keyFormulas: [
          {
            name: "Cultural understanding",
            statement:
              "Notice differences + notice similarities + ask respectful questions = intercultural understanding",
          },
        ],
        workedExample: {
          problem:
            "Two students argue that one country's festivals are 'the real celebrations.' How could they think like social scientists?",
          solution:
            "They could compare the purposes of celebrations, such as family, harvest or new year, and recognise that many cultures celebrate similar hopes in different ways.",
        },
      },
      questions: [
        mcqQ(
          "pypss-u1-l12-c1-q1",
          "foundation",
          "Which is the best description of cultural diversity?",
          [
            ["a", "All people must have the same traditions"],
            [
              "b",
              "Different groups have different ways of life, beliefs and celebrations",
            ],
            ["c", "Culture only means food"],
            ["d", "Only adults can have a culture"],
          ],
          "b",
          [
            [
              "definition",
              "Cultural diversity",
              "Diversity means many different cultures and ways of living exist together.",
            ],
          ],
          [
            [
              "Cultural diversity includes beliefs, languages, food, art and traditions, not one feature alone.",
              1,
              "B",
            ],
          ],
          "**(b)** Different groups have different ways of life, beliefs and celebrations",
          ["Thinking culture is only food or only for adults."],
        ),
        openQ(
          "pypss-u1-l12-c1-q2",
          "core",
          2,
          "Describe two similarities that can connect people from different cultures.",
          [
            [
              "principle",
              "Shared humanity",
              "People share common needs, emotions and hopes even when customs differ.",
            ],
          ],
          [
            [
              "Name a shared need or emotion, such as wanting family, safety, friendship or celebration.",
              1,
              "M",
            ],
            [
              "Name a second shared need or emotion and connect it to another culture.",
              1,
              "A",
            ],
          ],
          "Examples: all people need food and shelter; many celebrate birthdays, harvests or new beginnings; most value family and friendship.",
          {
            commonErrors: [
              "Listing differences instead of similarities.",
              "Giving stereotypes rather than genuine shared needs.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l12-c1-q3",
          "challenge",
          3,
          "Explain why respectful questions are better than assumptions when learning about someone's culture.",
          [
            [
              "principle",
              "Respectful inquiry",
              "Questions show curiosity; assumptions can spread misunderstandings or hurt feelings.",
            ],
            [
              "context",
              "Cultural sensitivity",
              "People are experts in their own lives, so listening matters.",
            ],
          ],
          [
            [
              "Assumptions may be wrong because people differ even within one culture.",
              1,
              "M",
            ],
            [
              "Respectful questions let the person explain what is important to them.",
              1,
              "M",
            ],
            [
              "Conclude that listening builds trust and intercultural understanding.",
              1,
              "A",
            ],
          ],
          "Respectful questions avoid false assumptions and let people share their own experiences, which builds trust.",
          {
            commonErrors: [
              "Saying all questions are rude.",
              "Treating one person's answer as true for every member of a culture.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l12-c1-q4",
          "challenge",
          6,
          "A school wants to celebrate many cultures during Culture Week.",
          [
            [
              "context",
              "Culture Week",
              "A strong celebration shares accurate information and involves community voices.",
            ],
            [
              "principle",
              "Inclusion",
              "Inclusion means more than display; it means participation and respect.",
            ],
          ],
          [
            [
              "a",
              "Name two ways students could learn about another culture accurately.",
              1,
              "M",
            ],
            [
              "a",
              "Examples include inviting family members, reading reliable books or researching with teachers.",
              1,
              "A",
            ],
            [
              "b",
              "Explain one risk of copying a tradition without understanding it.",
              1,
              "M",
            ],
            [
              "b",
              "Risk: it can become a costume or stereotype and disrespect the people who practise it.",
              1,
              "R",
            ],
            [
              "c",
              "Suggest one way to make the celebration inclusive rather than performative.",
              1,
              "M",
            ],
            [
              "c",
              "Example: ask cultural groups what they would like to share and listen to their ideas.",
              1,
              "A",
            ],
          ],
          "(a) Invite community voices or use reliable sources. (b) Copying without understanding can stereotype. (c) Ask cultural groups what to share and respect their guidance.",
          {
            parts: [
              {
                label: "a",
                prompt:
                  "Name two accurate ways to learn about another culture.",
                marks: 2,
              },
              {
                label: "b",
                prompt: "Explain one risk of copying a tradition carelessly.",
                marks: 2,
              },
              {
                label: "c",
                prompt:
                  "Suggest one inclusive way to celebrate cultures and explain why it helps.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Treating culture as costumes or entertainment only.",
              "Choosing sources without checking accuracy or respect.",
            ],
          },
        ),
        mcqQ(
          "pypss-u1-l12-c1-q5",
          "foundation",
          "Which is the best description of culture?",
          [
            ["a", "Only the food people eat"],
            [
              "b",
              "Shared ways of life including language, food, art and traditions",
            ],
            ["c", "Something only adults have"],
            ["d", "A type of clothing"],
          ],
          "b",
          [
            [
              "definition",
              "Culture",
              "Culture is the shared ways of life, beliefs, food, language, art and traditions of a group.",
            ],
          ],
          [
            [
              "Culture covers many parts of life, not just food or clothing.",
              1,
              "B",
            ],
          ],
          "**(b)** Shared ways of life including language, food, art and traditions",
          ["Thinking culture is only food or only for adults."],
        ),
        mcqQ(
          "pypss-u1-l12-c1-q6",
          "foundation",
          "Which is an example of cultural diversity in a class?",
          [
            ["a", "Everyone speaks the same language"],
            [
              "b",
              "Students eat different foods and celebrate different festivals",
            ],
            ["c", "Everyone has the same beliefs"],
            ["d", "No one has any traditions"],
          ],
          "b",
          [
            [
              "definition",
              "Cultural diversity",
              "Diversity means many different cultures and ways of living exist together.",
            ],
          ],
          [
            [
              "Different foods and festivals show many cultures living together.",
              1,
              "B",
            ],
          ],
          "**(b)** Students eat different foods and celebrate different festivals",
          ["Thinking diversity means everyone is the same."],
        ),
        mcqQ(
          "pypss-u1-l12-c1-q7",
          "core",
          "Why is it important to notice both differences and similarities between cultures?",
          [
            ["a", "So we can judge which culture is best"],
            ["b", "To understand people without judging them"],
            ["c", "To copy everything exactly"],
            ["d", "It is not important"],
          ],
          "b",
          [
            [
              "principle",
              "Cultural understanding",
              "Noticing differences and similarities builds understanding without judgement.",
            ],
          ],
          [
            [
              "Seeing both sides helps us connect with people while respecting their differences.",
              1,
              "B",
            ],
          ],
          "**(b)** To understand people without judging them",
          ["Trying to rank cultures or ignoring differences entirely."],
        ),
        mcqQ(
          "pypss-u1-l12-c1-q8",
          "core",
          "What should you do before joining in a tradition you do not know?",
          [
            ["a", "Mock it"],
            ["b", "Ask respectful questions about it"],
            ["c", "Ignore it completely"],
            ["d", "Assume it is wrong"],
          ],
          "b",
          [
            [
              "principle",
              "Respectful inquiry",
              "Asking questions kindly shows curiosity and respect.",
            ],
          ],
          [
            [
              "Respectful questions help you learn what the tradition means to people.",
              1,
              "B",
            ],
          ],
          "**(b)** Ask respectful questions about it",
          ["Mocking, ignoring or assuming without asking."],
        ),
        openQ(
          "pypss-u1-l12-c1-q9",
          "foundation",
          2,
          "Name two ways cultures can be different from each other.",
          [
            [
              "definition",
              "Cultural diversity",
              "Cultures differ in customs, food, language, art and celebrations.",
            ],
          ],
          [
            ["Name one difference, such as language or food.", 1, "M"],
            [
              "Name a second difference, such as celebrations or greetings.",
              1,
              "A",
            ],
          ],
          "Examples: language, food, festivals, greetings, music or clothing.",
          {
            commonErrors: [
              "Naming only one difference.",
              "Listing similarities instead of differences.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l12-c1-q10",
          "core",
          3,
          "Explain why cultural differences are not better or worse.",
          [
            [
              "principle",
              "Equality of cultures",
              "Different ways of living are simply different, not ranked.",
            ],
            [
              "context",
              "Shared humanity",
              "All cultures meet the same human needs in different ways.",
            ],
          ],
          [
            [
              "Each culture has developed ways to meet human needs like safety and belonging.",
              1,
              "M",
            ],
            [
              "Judging one as better reflects our own viewpoint, not truth.",
              1,
              "M",
            ],
            [
              "Conclude that respecting differences means valuing them equally.",
              1,
              "A",
            ],
          ],
          "Cultural differences are different ways of meeting human needs, so none is simply better or worse.",
          {
            commonErrors: [
              "Claiming one culture is superior.",
              "Ignoring that all cultures serve human needs.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l12-c1-q11",
          "core",
          3,
          "Describe one similarity that can connect people from different cultures.",
          [
            [
              "principle",
              "Shared humanity",
              "People share common needs, emotions and hopes even when customs differ.",
            ],
          ],
          [
            [
              "Name a shared need or emotion, such as family, safety or friendship.",
              1,
              "M",
            ],
            ["Explain how it appears in more than one culture.", 1, "M"],
            [
              "Conclude that similarities help us understand each other.",
              1,
              "A",
            ],
          ],
          "For example, most cultures celebrate birthdays or care for family, which connects people.",
          {
            commonErrors: [
              "Naming a difference instead of a similarity.",
              "Giving a stereotype rather than a real shared need.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l12-c1-q12",
          "challenge",
          4,
          "Your class wants to learn about a culture different from most students'. Answer the questions.",
          [
            [
              "context",
              "Respectful learning",
              "Learning about another culture requires accurate sources and respect.",
            ],
            [
              "principle",
              "Intercultural understanding",
              "Understanding grows through curiosity, accurate information and listening.",
            ],
          ],
          [
            [
              "a",
              "Name two respectful ways to learn about the culture.",
              1,
              "M",
            ],
            [
              "a",
              "Examples: invite a family member to share or use reliable books with the teacher.",
              1,
              "A",
            ],
            [
              "b",
              "Explain why respectful learning matters more than copying customs.",
              1,
              "M",
            ],
            [
              "b",
              "Without understanding, copying can become a stereotype or hurt the people who practise it.",
              1,
              "R",
            ],
          ],
          "(a) Invite community voices or use reliable sources. (b) Respectful learning avoids stereotypes and honours the people.",
          {
            parts: [
              {
                label: "a",
                prompt: "Name two respectful ways to learn about the culture.",
                marks: 2,
              },
              {
                label: "b",
                prompt: "Explain why respectful learning matters.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Treating culture as costumes or entertainment.",
              "Using sources without checking accuracy.",
            ],
          },
        ),
        {
          id: "pypss-u1-l12-c1-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Answer the counting questions about culture.",
          parts: [
            {
              label: "a",
              prompt:
                "How many of these are parts of culture: language, food, music, shoe size?",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Five students each bring a different traditional food. How many foods are there?",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 3 },
              { label: "b", answer: 5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Culture",
                statement:
                  "Culture is the shared ways of life, beliefs, food, language, art and traditions of a group.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Language, food and music are culture; shoe size is not.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Count the foods: 5 students bring 5 different foods.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 3 (b) 5",
            commonErrors: [
              "Counting shoe size as culture.",
              "Forgetting to count each food.",
            ],
          },
        },
        mcqQ(
          "pypss-u1-l12-c1-q14",
          "challenge",
          "A student says one country's festival is 'the real celebration.' What is the best response?",
          [
            ["a", "Agree, because that country is best"],
            [
              "b",
              "Explain that many cultures celebrate similar hopes in different ways",
            ],
            ["c", "Ignore them"],
            ["d", "Laugh at the idea"],
          ],
          "b",
          [
            [
              "principle",
              "Cultural understanding",
              "Celebrations in different cultures often share purposes like family or harvest.",
            ],
          ],
          [
            [
              "Recognising shared purposes shows that no single festival is 'the real' one.",
              1,
              "B",
            ],
          ],
          "**(b)** Explain that many cultures celebrate similar hopes in different ways",
          ["Agreeing one culture is superior or ignoring the comment."],
        ),
        openQ(
          "pypss-u1-l12-c1-q15",
          "challenge",
          4,
          "Culture Week is coming. Suggest two ways to celebrate many cultures respectfully.",
          [
            [
              "context",
              "Inclusive celebration",
              "Respectful celebration shares accurate information and involves community voices.",
            ],
            [
              "principle",
              "Inclusion",
              "Inclusion means participation and respect, not just display.",
            ],
          ],
          [
            [
              "a",
              "Suggest two inclusive actions, such as inviting families to share or displaying accurate information.",
              1,
              "M",
            ],
            [
              "a",
              "Give a second action, such as learning songs or stories with permission.",
              1,
              "A",
            ],
            [
              "b",
              "Explain why each action shows respect rather than copying.",
              1,
              "R",
            ],
            [
              "b",
              "Conclude that involving cultural groups honours what traditions mean to them.",
              1,
              "A",
            ],
          ],
          "(a) Invite family voices or use accurate displays. (b) These honour the people and meanings behind the traditions.",
          {
            parts: [
              {
                label: "a",
                prompt: "Suggest two inclusive ways to celebrate.",
                marks: 2,
              },
              {
                label: "b",
                prompt: "Explain why your ways show respect.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Treating traditions as costumes.",
              "Celebrating without involving the people concerned.",
            ],
          },
        ),
        mcqQ(
          "pypss-u1-l12-c1-q16",
          "core",
          "Respecting a culture means:",
          [
            ["a", "Treating traditions as costumes"],
            ["b", "Learning about them because they matter to people"],
            ["c", "Copying customs without understanding"],
            ["d", "Ignoring them completely"],
          ],
          "b",
          [
            [
              "principle",
              "Respect",
              "Respect means valuing differences and learning because traditions matter to people.",
            ],
          ],
          [
            [
              "Learning with care honours the people who practise the culture.",
              1,
              "B",
            ],
          ],
          "**(b)** Learning about them because they matter to people",
          ["Mocking, copying carelessly or ignoring cultures."],
        ),
      ],
    },
    {
      id: "pypss-u1-traditions-celebrations",
      title: "Traditions and celebrations",
      skill:
        "Describe the purposes of traditions and celebrations and explain how they express identity and community values.",
      lesson: {
        sections: [
          {
            heading: "Why traditions matter",
            body: "**Traditions** connect generations. They may mark birthdays, religious days, harvests, seasons, heroes or family memories. Through food, music, clothing, stories and rituals, traditions tell people: 'You belong to this story.'",
          },
          {
            heading: "Celebrations have purposes",
            body: "Celebrations can honour the past, welcome change, give thanks, strengthen family bonds or mark achievement. The same celebration may mean different things to different families, so we ask rather than assume.",
          },
          {
            heading: "Celebrating respectfully",
            body: "We can enjoy traditions we share and learn about those we do not. Respect means not mocking customs, asking before joining in, and recognising that some celebrations may be private or religious.",
          },
        ],
        keyFormulas: [
          {
            name: "Purpose of tradition",
            statement:
              "Tradition = memory + belonging + values passed to the next generation",
          },
        ],
        workedExample: {
          problem:
            "A classmate does not eat certain foods during a religious festival. How should the class respond?",
          solution:
            "Respect the choice, ask if they would like to explain or share another part of the celebration, and avoid pressuring them to join food activities.",
        },
      },
      questions: [
        mcqQ(
          "pypss-u1-l12-c2-q1",
          "foundation",
          "Which is an example of a tradition?",
          [
            ["a", "A random game invented today"],
            ["b", "A recipe passed down through a family for generations"],
            ["c", "A rule made only for one lesson"],
            ["d", "A toy that breaks quickly"],
          ],
          "b",
          [
            [
              "definition",
              "Tradition",
              "A tradition is a custom passed down through families or communities over time.",
            ],
          ],
          [
            [
              "A family recipe passed through generations is a tradition because it connects people across time.",
              1,
              "B",
            ],
          ],
          "**(b)** A recipe passed down through a family for generations",
          ["Confusing a tradition with a temporary rule or new invention."],
        ),
        openQ(
          "pypss-u1-l12-c2-q2",
          "core",
          2,
          "Describe two purposes that a celebration might have.",
          [
            [
              "principle",
              "Purposes of celebration",
              "Celebrations may honour the past, welcome change, give thanks or strengthen relationships.",
            ],
          ],
          [
            [
              "Name a purpose such as giving thanks, marking achievement or welcoming a season.",
              1,
              "M",
            ],
            ["Name a second purpose and give a matching example.", 1, "A"],
          ],
          "Examples: harvest festivals give thanks; birthdays mark growth; New Year welcomes change; family gatherings strengthen bonds.",
          {
            commonErrors: [
              "Saying celebrations are only parties.",
              "Repeating one purpose twice.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l12-c2-q3",
          "challenge",
          3,
          "Explain how traditions can help a community remember its values.",
          [
            [
              "principle",
              "Tradition and values",
              "Repeated customs carry beliefs and expectations from one generation to the next.",
            ],
            [
              "context",
              "Examples",
              "Stories, food, music and rituals can symbolise values such as gratitude or courage.",
            ],
          ],
          [
            [
              "Traditions repeat actions that express what a group thinks is important.",
              1,
              "M",
            ],
            [
              "Give an example, such as sharing food showing hospitality or stories teaching courage.",
              1,
              "M",
            ],
            [
              "Conclude that traditions help new members learn what the community values.",
              1,
              "A",
            ],
          ],
          "Traditions repeat meaningful actions, such as sharing food or telling stories, which teach values like hospitality and courage.",
          {
            commonErrors: [
              "Listing traditions without explaining values.",
              "Assuming all traditions have the same meaning for everyone.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l12-c2-q4",
          "challenge",
          6,
          "A classmate invites you to a celebration, but you are unsure whether you can join every activity.",
          [
            [
              "context",
              "Respectful participation",
              "Joining a celebration should be voluntary and guided by the hosts' wishes.",
            ],
            [
              "principle",
              "Respect",
              "Respect includes asking questions, accepting limits and not mocking customs.",
            ],
          ],
          [
            [
              "a",
              "Name two respectful questions you could ask before joining.",
              1,
              "M",
            ],
            [
              "a",
              "Examples: 'What should I wear?' or 'Is there anything I should not do?'",
              1,
              "A",
            ],
            [
              "b",
              "Explain why it is okay to join only some activities.",
              1,
              "M",
            ],
            [
              "b",
              "Some parts may be private, religious or uncomfortable, so hosts should guide participation.",
              1,
              "R",
            ],
            [
              "c",
              "Describe how you could show respect even if you do not join everything.",
              1,
              "M",
            ],
            [
              "c",
              "Listen, follow instructions, thank hosts and avoid joking about customs.",
              1,
              "A",
            ],
          ],
          "(a) Ask about dress or boundaries. (b) Some activities may be private or religious. (c) Listen, follow instructions and thank hosts.",
          {
            parts: [
              {
                label: "a",
                prompt: "Name two respectful questions to ask before joining.",
                marks: 2,
              },
              {
                label: "b",
                prompt:
                  "Explain why joining only some activities can be respectful.",
                marks: 2,
              },
              {
                label: "c",
                prompt:
                  "Describe two ways to show respect during the celebration.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Assuming every celebration must be joined fully.",
              "Mocking customs or ignoring the hosts' guidance.",
            ],
          },
        ),
        mcqQ(
          "pypss-u1-l12-c2-q5",
          "foundation",
          "What is a tradition?",
          [
            [
              "a",
              "A custom passed down through families or communities over time",
            ],
            ["b", "A new invention"],
            ["c", "A rule made for one lesson"],
            ["d", "A random game"],
          ],
          "a",
          [
            [
              "definition",
              "Tradition",
              "A tradition is a custom passed down through families or communities over time.",
            ],
          ],
          [
            [
              "Traditions connect generations through repeated customs.",
              1,
              "B",
            ],
          ],
          "**(a)** A custom passed down through families or communities over time",
          ["Confusing a tradition with a new invention or one-time rule."],
        ),
        mcqQ(
          "pypss-u1-l12-c2-q6",
          "foundation",
          "Which is a purpose of a celebration?",
          [
            ["a", "Only to eat cake"],
            ["b", "To honour the past, give thanks or welcome change"],
            ["c", "To punish people"],
            ["d", "Celebrations have no purpose"],
          ],
          "b",
          [
            [
              "principle",
              "Purposes of celebration",
              "Celebrations may honour the past, welcome change, give thanks or strengthen bonds.",
            ],
          ],
          [["Celebrations mark important meanings, not just food.", 1, "B"]],
          "**(b)** To honour the past, give thanks or welcome change",
          ["Thinking celebrations are only parties."],
        ),
        mcqQ(
          "pypss-u1-l12-c2-q7",
          "core",
          "How do traditions connect generations?",
          [
            ["a", "They do not connect anyone"],
            ["b", "They pass memories, values and customs to children"],
            ["c", "Only through books"],
            ["d", "By ending old customs"],
          ],
          "b",
          [
            [
              "principle",
              "Tradition and belonging",
              "Traditions carry stories and values from one generation to the next.",
            ],
          ],
          [
            [
              "Repeated customs teach children what the community values.",
              1,
              "B",
            ],
          ],
          "**(b)** They pass memories, values and customs to children",
          ["Thinking traditions are isolated to one person."],
        ),
        mcqQ(
          "pypss-u1-l12-c2-q8",
          "core",
          "In a tradition, 'You belong to this story' means:",
          [
            ["a", "Traditions mark a person's belonging to a group"],
            ["b", "Only stories matter"],
            ["c", "People must leave the group"],
            ["d", "Nothing important"],
          ],
          "a",
          [
            [
              "principle",
              "Belonging",
              "Belonging means feeling connected to a group or place.",
            ],
          ],
          [
            [
              "Sharing customs shows members they are part of the group's story.",
              1,
              "B",
            ],
          ],
          "**(a)** Traditions mark a person's belonging to a group",
          ["Missing that traditions express belonging."],
        ),
        openQ(
          "pypss-u1-l12-c2-q9",
          "foundation",
          2,
          "Name two purposes a celebration might have.",
          [
            [
              "principle",
              "Purposes of celebration",
              "Celebrations may honour the past, welcome change, give thanks or strengthen relationships.",
            ],
          ],
          [
            [
              "Name one purpose, such as giving thanks or marking achievement.",
              1,
              "M",
            ],
            [
              "Name a second purpose, such as welcoming a season or family gathering.",
              1,
              "A",
            ],
          ],
          "Examples: harvest thanks, birthdays, New Year change, family bonds.",
          {
            commonErrors: [
              "Only saying 'to have fun'.",
              "Repeating the same purpose twice.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l12-c2-q10",
          "core",
          3,
          "Explain how a tradition can teach a community's values.",
          [
            [
              "principle",
              "Tradition and values",
              "Repeated customs carry beliefs and expectations to new generations.",
            ],
            [
              "context",
              "Examples",
              "Food sharing can teach hospitality; stories can teach courage.",
            ],
          ],
          [
            [
              "Traditions repeat actions that express what the group thinks is important.",
              1,
              "M",
            ],
            [
              "Give an example, such as sharing food showing hospitality or songs teaching joy.",
              1,
              "M",
            ],
            [
              "Conclude that new members learn the community's values through traditions.",
              1,
              "A",
            ],
          ],
          "Traditions repeat meaningful actions that teach values like hospitality, courage or gratitude.",
          {
            commonErrors: [
              "Listing traditions without explaining values.",
              "Assuming all traditions mean the same to everyone.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l12-c2-q11",
          "core",
          3,
          "Describe how you could show respect for a celebration you do not join.",
          [
            [
              "principle",
              "Respect",
              "Respect includes accepting limits and not mocking customs.",
            ],
            [
              "context",
              "Sensitive celebrations",
              "Some celebrations may be private or religious.",
            ],
          ],
          [
            [
              "Name one respectful action, such as listening or asking before joining.",
              1,
              "M",
            ],
            [
              "Name a second action, such as not joking about customs or thanking hosts.",
              1,
              "M",
            ],
            [
              "Explain that respecting others' celebrations supports belonging.",
              1,
              "A",
            ],
          ],
          "Listen, ask questions, avoid mocking and accept that some parts may be private.",
          {
            commonErrors: [
              "Pressuring others to join.",
              "Mocking customs you do not understand.",
            ],
          },
        ),
        openQ(
          "pypss-u1-l12-c2-q12",
          "challenge",
          4,
          "A friend invites you to a religious celebration, but some parts feel private. Answer the questions.",
          [
            [
              "context",
              "Respectful participation",
              "Joining should be voluntary and guided by the hosts' wishes.",
            ],
            [
              "principle",
              "Respect",
              "Respect includes asking questions and accepting limits.",
            ],
          ],
          [
            [
              "a",
              "Name two respectful questions to ask before joining.",
              1,
              "M",
            ],
            [
              "a",
              "Examples: 'What should I wear?' or 'Is there anything I should not do?'",
              1,
              "A",
            ],
            [
              "b",
              "Explain why joining only some activities can be respectful.",
              1,
              "M",
            ],
            [
              "b",
              "Some parts may be private or religious, so hosts should guide participation.",
              1,
              "R",
            ],
          ],
          "(a) Ask about dress or boundaries. (b) Some activities may be private; hosts guide what guests join.",
          {
            parts: [
              {
                label: "a",
                prompt: "Name two respectful questions to ask.",
                marks: 2,
              },
              {
                label: "b",
                prompt: "Explain why partial joining can be respectful.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Assuming every part must be joined.",
              "Pressuring the hosts or yourself.",
            ],
          },
        ),
        {
          id: "pypss-u1-l12-c2-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Answer the counting questions about celebrations.",
          parts: [
            {
              label: "a",
              prompt:
                "How many main purposes of celebration are listed: honour the past, welcome change, give thanks, strengthen bonds?",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "A family celebrates a birthday once a year for 6 years. How many birthdays is that?",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 4 },
              { label: "b", answer: 6 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Celebration",
                statement:
                  "A celebration is a special event marking an important day, belief, season or achievement.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Count the purposes: honour past, welcome change, give thanks, strengthen bonds = 4.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "One birthday per year for 6 years equals 6 birthdays.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 4 (b) 6",
            commonErrors: [
              "Missing one purpose when counting.",
              "Adding instead of counting years.",
            ],
          },
        },
        mcqQ(
          "pypss-u1-l12-c2-q14",
          "challenge",
          "Why should we ask before joining someone's celebration?",
          [
            ["a", "To be rude on purpose"],
            [
              "b",
              "Because some parts may be private or religious and the hosts know best",
            ],
            ["c", "We should never join"],
            ["d", "To copy them exactly"],
          ],
          "b",
          [
            [
              "principle",
              "Respect",
              "Respect includes asking before joining and accepting the hosts' guidance.",
            ],
          ],
          [
            [
              "Hosts know which parts are open to guests; asking prevents disrespect.",
              1,
              "B",
            ],
          ],
          "**(b)** Because some parts may be private or religious and the hosts know best",
          ["Assuming all celebrations are open to everyone."],
        ),
        openQ(
          "pypss-u1-l12-c2-q15",
          "challenge",
          4,
          "Your school wants to celebrate many different festivals. Suggest two respectful ways to do it.",
          [
            [
              "context",
              "School celebrations",
              "School celebrations should be accurate, voluntary and guided by cultural groups.",
            ],
            [
              "principle",
              "Respect",
              "Respect means learning about customs and not mocking or copying carelessly.",
            ],
          ],
          [
            [
              "a",
              "Suggest two respectful ways, such as inviting families to share or displaying accurate information.",
              1,
              "M",
            ],
            [
              "a",
              "Give a second way, such as learning songs with permission or asking what to share.",
              1,
              "A",
            ],
            [
              "b",
              "Explain why each way honours the traditions and the people.",
              1,
              "R",
            ],
            [
              "b",
              "Conclude that respect means letting cultural groups guide how their traditions are shared.",
              1,
              "A",
            ],
          ],
          "(a) Invite family voices or use accurate displays. (b) These honour meanings and let cultural groups guide participation.",
          {
            parts: [
              {
                label: "a",
                prompt: "Suggest two respectful ways to celebrate.",
                marks: 2,
              },
              {
                label: "b",
                prompt: "Explain why they show respect.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Treating festivals as entertainment only.",
              "Celebrating customs without the people's input.",
            ],
          },
        ),
        mcqQ(
          "pypss-u1-l12-c2-q16",
          "core",
          "Which shows respect during a celebration?",
          [
            ["a", "Joking about the customs"],
            ["b", "Listening, following instructions and thanking the hosts"],
            ["c", "Ignoring the hosts completely"],
            ["d", "Pressuring others to join food activities"],
          ],
          "b",
          [
            [
              "principle",
              "Respect",
              "Respect means listening, following guidance and thanking hosts.",
            ],
          ],
          [
            [
              "Listening and thanking show care for the hosts and their customs.",
              1,
              "B",
            ],
          ],
          "**(b)** Listening, following instructions and thanking the hosts",
          ["Mocking, ignoring or pressuring during celebrations."],
        ),
      ],
    },
  ],
};

import type { Lesson } from "../../../types.ts";
import { mcqQ, openQ } from "../helpers.ts";

export const lesson33: Lesson = {
  id: "pypss-u3-lesson-3-3",
  code: "3-3",
  title: "Global Connections",
  goal: "I CAN explain how trade, migration and communication connect people and places, and why global citizenship matters.",
  standards: [
    "PYP Social Studies: People and cultures",
    "PYP transdisciplinary theme: How We Organize Ourselves",
    "PYP transdisciplinary theme: Sharing the Planet",
  ],
  vocabulary: [
    {
      term: "Trade",
      definition:
        "The exchange of goods and services between people or places.",
    },
    {
      term: "Globalisation",
      definition:
        "The increasing connection of people, places and economies around the world.",
    },
    {
      term: "Interdependence",
      definition: "Relying on others for goods, ideas or support.",
    },
    {
      term: "Communication",
      definition:
        "Sharing information through speech, writing, images or technology.",
    },
    {
      term: "Global citizen",
      definition:
        "A person who understands and cares about people and issues beyond their own community.",
    },
    {
      term: "Fair trade",
      definition:
        "Trade that aims to pay producers fairly and protect workers and environments.",
    },
  ],
  concepts: [
    {
      id: "pypss-u3-trade-communication",
      title: "Trade and communication",
      skill:
        "Explain how goods, ideas and messages move between places and why connections matter.",
      lesson: {
        sections: [
          {
            heading: "Connected by trade",
            body: "No community makes everything it needs. **Trade** exchanges food, clothes, tools and ideas across distances. Ports, markets, roads and the internet connect producers and consumers. Fair trade helps ensure workers are treated well.",
          },
          {
            heading: "Connected by communication",
            body: "Letters, phones, radio, television and the internet let people share news, stories and culture quickly. Communication builds understanding but can also spread rumours or harm. Wise users check information and communicate respectfully.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypss-u3-l33-c1-q1",
          "foundation",
          "Which is an example of trade?",
          [
            ["a", "A family eating dinner"],
            ["b", "A farmer selling fruit to a market"],
            ["c", "A child drawing a picture"],
            ["d", "A teacher giving homework"],
          ],
          "b",
          [
            [
              "definition",
              "Trade",
              "Trade is the exchange of goods or services between people or places.",
            ],
          ],
          [["Selling fruit to a market exchanges goods for money.", 1, "B"]],
          "**(b)** A farmer selling fruit to a market",
          ["Confusing ordinary activities with exchange of goods."],
        ),
        openQ(
          "pypss-u3-l33-c1-q2",
          "core",
          2,
          "Describe two ways communication connects people across distances.",
          [
            [
              "definition",
              "Communication",
              "Communication shares information through speech, writing, images or technology.",
            ],
          ],
          [
            [
              "Name a traditional method such as letters or messengers.",
              1,
              "M",
            ],
            ["Name a modern method such as phones, radio or internet.", 1, "A"],
          ],
          "Examples: letters, telephone calls, radio broadcasts, video calls, social media.",
          {
            commonErrors: [
              "Only naming one method.",
              "Ignoring that communication can spread both good and bad information.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l33-c1-q3",
          "challenge",
          3,
          "Explain why globalisation creates both opportunities and challenges.",
          [
            [
              "principle",
              "Globalisation",
              "Connections increase access to goods and ideas but also spread problems faster.",
            ],
            [
              "context",
              "Examples",
              "Online learning helps students; misinformation or unfair trade harms communities.",
            ],
          ],
          [
            [
              "Connections give access to education, markets and cultures.",
              1,
              "M",
            ],
            [
              "They can also spread pollution, rumours or unequal power.",
              1,
              "M",
            ],
            [
              "Conclude that global citizens must use connections wisely.",
              1,
              "A",
            ],
          ],
          "Globalisation connects people for opportunity but also spreads problems, so wise choices matter.",
          {
            commonErrors: [
              "Only praising globalisation.",
              "Only criticising it without balance.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l33-c1-q4",
          "challenge",
          6,
          "A school wants to buy uniforms from another country.",
          [
            [
              "context",
              "Global trade decision",
              "Buying abroad may lower costs but affect workers and quality.",
            ],
            [
              "principle",
              "Fair trade",
              "Ethical choices consider workers, environments and long-term fairness.",
            ],
          ],
          [
            ["a", "Name two possible benefits of buying abroad.", 1, "M"],
            [
              "a",
              "Examples: lower price, wider choice or better quality.",
              1,
              "A",
            ],
            ["b", "Name two possible harms.", 1, "M"],
            [
              "b",
              "Examples: unfair wages, poor conditions or environmental damage.",
              1,
              "R",
            ],
            ["c", "Suggest one responsible way to decide.", 1, "M"],
            [
              "c",
              "Example: choose fair-trade suppliers or ask about working conditions.",
              1,
              "A",
            ],
          ],
          "(a) Lower price, wider choice. (b) Unfair wages, poor conditions. (c) Choose fair-trade or check conditions.",
          {
            parts: [
              { label: "a", prompt: "Name two benefits.", marks: 2 },
              { label: "b", prompt: "Name two harms.", marks: 2 },
              {
                label: "c",
                prompt: "Suggest one responsible decision.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Only considering price.",
              "Ignoring worker or environmental impact.",
            ],
          },
        ),
        mcqQ(
          "pypss-u3-l33-c1-q5",
          "foundation",
          "Trade is:",
          [
            ["a", "Eating dinner at home"],
            ["b", "The exchange of goods or services between people or places"],
            ["c", "Drawing a picture"],
            ["d", "Doing homework"],
          ],
          "b",
          [
            [
              "definition",
              "Trade",
              "Trade is the exchange of goods or services between people or places.",
            ],
          ],
          [
            [
              "Trade involves exchanging goods or services, not just ordinary activities.",
              1,
              "B",
            ],
          ],
          "**(b)** The exchange of goods or services between people or places",
          ["Confusing ordinary activities with exchange of goods."],
        ),
        mcqQ(
          "pypss-u3-l33-c1-q6",
          "foundation",
          "Which is a way people communicate across distances?",
          [
            ["a", "Only shouting nearby"],
            ["b", "Letters, phones or the internet"],
            ["c", "Only talking in person"],
            ["d", "Silence"],
          ],
          "b",
          [
            [
              "definition",
              "Communication",
              "Communication shares information through speech, writing, images or technology.",
            ],
          ],
          [
            [
              "Letters, phones and internet let people communicate far apart.",
              1,
              "B",
            ],
          ],
          "**(b)** Letters, phones or the internet",
          ["Thinking communication only happens face to face."],
        ),
        mcqQ(
          "pypss-u3-l33-c1-q7",
          "core",
          "Why does no community make everything it needs?",
          [
            ["a", "They do make everything"],
            ["b", "Communities trade because they lack some resources"],
            ["c", "For no reason"],
            ["d", "To be lazy"],
          ],
          "b",
          [
            [
              "principle",
              "Interdependence",
              "Communities rely on each other for goods and resources they cannot make.",
            ],
          ],
          [
            [
              "Different places have different resources, so trade is needed.",
              1,
              "B",
            ],
          ],
          "**(b)** Communities trade because they lack some resources",
          ["Thinking every community is self-sufficient."],
        ),
        mcqQ(
          "pypss-u3-l33-c1-q8",
          "core",
          "What is globalisation?",
          [
            ["a", "Staying local always"],
            [
              "b",
              "The increasing connection of people and places around the world",
            ],
            ["c", "Only travelling"],
            ["d", "Nothing important"],
          ],
          "b",
          [
            [
              "definition",
              "Globalisation",
              "Globalisation is the increasing connection of people, places and economies around the world.",
            ],
          ],
          [
            [
              "Globalisation means the world is more connected through trade and communication.",
              1,
              "B",
            ],
          ],
          "**(b)** The increasing connection of people and places around the world",
          ["Thinking globalisation is only travel or nothing."],
        ),
        openQ(
          "pypss-u3-l33-c1-q9",
          "foundation",
          2,
          "Name two things communities might trade with each other.",
          [
            [
              "definition",
              "Trade",
              "Trade is the exchange of goods or services between people or places.",
            ],
          ],
          [
            ["Name one traded good, such as food or cloth.", 1, "M"],
            ["Name a second good or service, such as tools or ideas.", 1, "A"],
          ],
          "Examples: food, clothes, tools, medicines, ideas, crafts.",
          {
            commonErrors: [
              "Naming only one item.",
              "Naming things not traded.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l33-c1-q10",
          "core",
          3,
          "Explain how communication can spread both good and bad information.",
          [
            [
              "principle",
              "Communication impact",
              "Communication shares news and ideas quickly, for good or harm.",
            ],
            [
              "context",
              "Examples",
              "News and learning help people; rumours and lies can hurt.",
            ],
          ],
          [
            [
              "Communication can spread helpful news, learning and culture.",
              1,
              "M",
            ],
            ["It can also spread rumours or harmful messages quickly.", 1, "M"],
            [
              "Conclude that wise users must check information and communicate respectfully.",
              1,
              "A",
            ],
          ],
          "Communication spreads useful information but also rumours, so checking facts and being kind matters.",
          {
            commonErrors: [
              "Saying communication is only good.",
              "Ignoring that bad information spreads too.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l33-c1-q11",
          "core",
          3,
          "Describe how the internet connects people across the world.",
          [
            [
              "principle",
              "Communication",
              "Technology lets people share messages, pictures and ideas instantly.",
            ],
            [
              "context",
              "Examples",
              "Video calls, messages and shared learning connect distant people.",
            ],
          ],
          [
            ["The internet lets people send messages instantly.", 1, "M"],
            [
              "It allows sharing pictures, videos and learning across distances.",
              1,
              "M",
            ],
            [
              "Conclude that the internet makes the world feel smaller and more connected.",
              1,
              "A",
            ],
          ],
          "The internet connects people instantly for messages, pictures and learning, shrinking distances.",
          {
            commonErrors: [
              "Thinking the internet only provides entertainment.",
              "Ignoring its connecting role.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l33-c1-q12",
          "challenge",
          4,
          "A school wants to buy chocolate from another country. Answer the questions.",
          [
            [
              "context",
              "Global trade decision",
              "Buying abroad may lower costs but affect workers and quality.",
            ],
            [
              "principle",
              "Fair trade",
              "Ethical choices consider workers, environments and long-term fairness.",
            ],
          ],
          [
            ["a", "Name two possible benefits of buying abroad.", 1, "M"],
            [
              "a",
              "Examples: lower price, wider choice or better quality.",
              1,
              "A",
            ],
            [
              "b",
              "Name two possible harms and one responsible choice.",
              1,
              "M",
            ],
            [
              "b",
              "Example: unfair wages or harm; choose fair-trade suppliers.",
              1,
              "R",
            ],
          ],
          "(a) Lower price and choice. (b) Unfair wages or harm; choose fair-trade.",
          {
            parts: [
              { label: "a", prompt: "Name two benefits.", marks: 2 },
              {
                label: "b",
                prompt: "Name two harms and one responsible choice.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Only considering price.",
              "Ignoring worker or environmental impact.",
            ],
          },
        ),
        {
          id: "pypss-u3-l33-c1-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Answer the counting questions about trade and communication.",
          parts: [
            {
              label: "a",
              prompt:
                "A market has 8 stalls selling fruit. 3 close down. How many stalls remain?",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "A letter takes 2 weeks to arrive. How many days is that?",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 5 },
              { label: "b", answer: 14 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Trade",
                statement:
                  "Trade is the exchange of goods or services between people or places.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Subtract the closures: 8 minus 3 equals 5 stalls.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Two weeks at 7 days each equals 14 days.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 5 (b) 14",
            commonErrors: [
              "Adding instead of subtracting.",
              "Forgetting 7 days per week.",
            ],
          },
        },
        mcqQ(
          "pypss-u3-l33-c1-q14",
          "challenge",
          "Why is fair trade important?",
          [
            ["a", "It is not important"],
            [
              "b",
              "It ensures workers are treated fairly and environments are protected",
            ],
            ["c", "It only matters to adults"],
            ["d", "To increase prices"],
          ],
          "b",
          [
            [
              "definition",
              "Fair trade",
              "Fair trade aims to pay producers fairly and protect workers and environments.",
            ],
          ],
          [
            [
              "Fair trade makes sure the people behind products are treated well.",
              1,
              "B",
            ],
          ],
          "**(b)** It ensures workers are treated fairly and environments are protected",
          ["Thinking only price matters in trade."],
        ),
        openQ(
          "pypss-u3-l33-c1-q15",
          "challenge",
          4,
          "Your class finds information online. Suggest two ways to check it is true and explain why checking matters.",
          [
            [
              "context",
              "Checking information",
              "Online information can be wrong or biased.",
            ],
            [
              "principle",
              "Wise communication",
              "Checking sources prevents spreading false information.",
            ],
          ],
          [
            [
              "a",
              "Suggest two checks, such as comparing with another source or asking a teacher.",
              1,
              "M",
            ],
            [
              "a",
              "Give an example like looking for the original source.",
              1,
              "A",
            ],
            [
              "b",
              "Explain why checking prevents harm from false information.",
              1,
              "M",
            ],
            [
              "b",
              "Conclude that checking is part of responsible communication.",
              1,
              "A",
            ],
          ],
          "(a) Compare sources or ask an expert. (b) Checking stops false information from spreading.",
          {
            parts: [
              {
                label: "a",
                prompt: "Suggest two ways to check information.",
                marks: 2,
              },
              { label: "b", prompt: "Explain why checking matters.", marks: 2 },
            ],
            commonErrors: [
              "Trusting the first result found.",
              "Not linking checks to responsible sharing.",
            ],
          },
        ),
        mcqQ(
          "pypss-u3-l33-c1-q16",
          "core",
          "Which best describes interdependence in trade?",
          [
            ["a", "Every community makes everything alone"],
            ["b", "Communities rely on each other for goods they cannot make"],
            ["c", "Trade is useless"],
            ["d", "Only one country trades"],
          ],
          "b",
          [
            [
              "definition",
              "Interdependence",
              "Interdependence is relying on others for goods, ideas or support.",
            ],
          ],
          [
            [
              "Communities depend on each other because no place makes everything.",
              1,
              "B",
            ],
          ],
          "**(b)** Communities rely on each other for goods they cannot make",
          ["Thinking communities are completely independent."],
        ),
      ],
    },
    {
      id: "pypss-u3-global-citizenship",
      title: "Global citizenship",
      skill:
        "Explain what it means to be a global citizen and describe actions that support people and the planet.",
      lesson: {
        sections: [
          {
            heading: "Thinking beyond ourselves",
            body: "A **global citizen** understands that actions in one place can affect people far away. This does not mean ignoring local needs; it means caring about both. Global citizens learn about other cultures, protect shared resources and act for fairness.",
          },
          {
            heading: "Small actions matter",
            body: "We can be global citizens by reducing waste, learning about other places, speaking respectfully online, supporting fair products and helping neighbours. Change begins with informed, kind and responsible choices.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypss-u3-l33-c2-q1",
          "foundation",
          "Which best describes a global citizen?",
          [
            ["a", "Someone who only cares about their own town"],
            [
              "b",
              "Someone who understands and cares about people beyond their community",
            ],
            ["c", "Someone who travels constantly"],
            ["d", "Someone who ignores world issues"],
          ],
          "b",
          [
            [
              "definition",
              "Global citizen",
              "A global citizen cares about people and issues beyond their local community.",
            ],
          ],
          [
            [
              "Global citizenship is about awareness and care, not constant travel.",
              1,
              "B",
            ],
          ],
          "**(b)** Someone who understands and cares about people beyond their community",
          ["Thinking travel is required or local care is enough."],
        ),
        openQ(
          "pypss-u3-l33-c2-q2",
          "core",
          2,
          "Give two actions a student can take to be a global citizen.",
          [
            [
              "principle",
              "Global citizenship",
              "Actions include learning, reducing waste and acting respectfully.",
            ],
          ],
          [
            [
              "Name an awareness action such as learning about other cultures or checking information.",
              1,
              "M",
            ],
            [
              "Name a practical action such as recycling or reducing waste.",
              1,
              "A",
            ],
          ],
          "Examples: learn about other places, reduce waste, speak respectfully online, support fair products.",
          {
            commonErrors: [
              "Only naming adult actions.",
              "Suggesting actions that harm others.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l33-c2-q3",
          "challenge",
          3,
          "Explain why local actions can have global effects.",
          [
            [
              "principle",
              "Interdependence",
              "Local choices affect resources, pollution and trade that reach far beyond home.",
            ],
            [
              "context",
              "Example",
              "Recycling in one school reduces landfill; buying fair products supports distant workers.",
            ],
          ],
          [
            [
              "Local actions use shared resources or affect supply chains.",
              1,
              "M",
            ],
            ["Small choices can multiply when many people act.", 1, "M"],
            [
              "Conclude that local responsibility supports global wellbeing.",
              1,
              "A",
            ],
          ],
          "Local actions affect shared resources and distant people, so responsible choices matter globally.",
          {
            commonErrors: [
              "Saying local actions have no global effect.",
              "Ignoring supply chains or pollution.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l33-c2-q4",
          "challenge",
          6,
          "The class wants to take one action for the planet and one for people.",
          [
            [
              "context",
              "Action planning",
              "Effective actions are realistic, respectful and connected to evidence.",
            ],
            [
              "principle",
              "Global citizenship",
              "Global citizenship combines awareness with responsible action.",
            ],
          ],
          [
            ["a", "Suggest one realistic environmental action.", 1, "M"],
            ["a", "Examples: reduce waste, plant trees or save water.", 1, "A"],
            ["b", "Suggest one action that supports people elsewhere.", 1, "M"],
            [
              "b",
              "Examples: learn about another culture, support fair trade or raise awareness.",
              1,
              "R",
            ],
            [
              "c",
              "Explain how the class could evaluate whether the actions worked.",
              1,
              "M",
            ],
            [
              "c",
              "Examples: track waste reduced, feedback from partners or reflection on learning.",
              1,
              "A",
            ],
          ],
          "(a) Reduce waste/plant trees. (b) Learn culture/support fair trade. (c) Track results and reflect.",
          {
            parts: [
              {
                label: "a",
                prompt: "Suggest one environmental action.",
                marks: 2,
              },
              {
                label: "b",
                prompt: "Suggest one action for people.",
                marks: 2,
              },
              { label: "c", prompt: "Explain evaluation.", marks: 2 },
            ],
            commonErrors: [
              "Choosing unrealistic actions.",
              "No way to measure success.",
            ],
          },
        ),
        mcqQ(
          "pypss-u3-l33-c2-q5",
          "foundation",
          "A global citizen:",
          [
            ["a", "Only cares about their own town"],
            ["b", "Understands and cares about people beyond their community"],
            ["c", "Must travel constantly"],
            ["d", "Ignores world issues"],
          ],
          "b",
          [
            [
              "definition",
              "Global citizen",
              "A global citizen cares about people and issues beyond their local community.",
            ],
          ],
          [
            [
              "Global citizenship is about awareness and care, not constant travel.",
              1,
              "B",
            ],
          ],
          "**(b)** Understands and cares about people beyond their community",
          ["Thinking travel is required or local care is enough."],
        ),
        mcqQ(
          "pypss-u3-l33-c2-q6",
          "foundation",
          "Which is a small action for the planet?",
          [
            ["a", "Wasting water"],
            ["b", "Reducing waste and recycling"],
            ["c", "Leaving litter"],
            ["d", "Using more plastic"],
          ],
          "b",
          [
            [
              "principle",
              "Global citizenship",
              "Small actions like reducing waste help the shared planet.",
            ],
          ],
          [["Recycling and reducing waste protect shared resources.", 1, "B"]],
          "**(b)** Reducing waste and recycling",
          ["Choosing wasteful actions instead of protective ones."],
        ),
        mcqQ(
          "pypss-u3-l33-c2-q7",
          "core",
          "Why can local actions have global effects?",
          [
            ["a", "They cannot have global effects"],
            ["b", "Local choices affect shared resources and distant people"],
            ["c", "Only big actions matter"],
            ["d", "There is no connection"],
          ],
          "b",
          [
            [
              "principle",
              "Interdependence",
              "Local choices affect resources, pollution and trade that reach far beyond home.",
            ],
          ],
          [
            [
              "Recycling or buying products affects resources and workers far away.",
              1,
              "B",
            ],
          ],
          "**(b)** Local choices affect shared resources and distant people",
          ["Thinking local actions stay local."],
        ),
        mcqQ(
          "pypss-u3-l33-c2-q8",
          "core",
          "Which shows global citizenship?",
          [
            ["a", "Ignoring other cultures"],
            ["b", "Learning about other places and acting responsibly online"],
            ["c", "Only caring locally"],
            ["d", "Spreading rumours"],
          ],
          "b",
          [
            [
              "principle",
              "Global citizenship",
              "Global citizens learn about others and act responsibly.",
            ],
          ],
          [
            [
              "Learning and respectful online behaviour show care beyond the community.",
              1,
              "B",
            ],
          ],
          "**(b)** Learning about other places and acting responsibly online",
          ["Choosing actions that ignore or harm others."],
        ),
        openQ(
          "pypss-u3-l33-c2-q9",
          "foundation",
          2,
          "Name two actions a student can take to be a global citizen.",
          [
            [
              "principle",
              "Global citizenship",
              "Actions include learning, reducing waste and acting respectfully.",
            ],
          ],
          [
            [
              "Name an awareness action, such as learning about other cultures.",
              1,
              "M",
            ],
            [
              "Name a practical action, such as recycling or reducing waste.",
              1,
              "A",
            ],
          ],
          "Examples: learn about other places, reduce waste, speak respectfully online.",
          {
            commonErrors: [
              "Only naming adult actions.",
              "Suggesting actions that harm others.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l33-c2-q10",
          "core",
          3,
          "Explain how reducing waste in one school can help the planet.",
          [
            [
              "principle",
              "Interdependence",
              "Local choices affect shared resources that reach far beyond home.",
            ],
            [
              "context",
              "Example",
              "Less waste means less landfill and pollution.",
            ],
          ],
          [
            [
              "Reducing waste uses fewer shared resources like land and energy.",
              1,
              "M",
            ],
            ["It reduces pollution that can travel to other places.", 1, "M"],
            [
              "Conclude that small local actions support global wellbeing.",
              1,
              "A",
            ],
          ],
          "Reducing waste saves shared resources and cuts pollution, helping people far beyond the school.",
          {
            commonErrors: [
              "Saying school waste does not matter.",
              "Ignoring pollution's wider reach.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l33-c2-q11",
          "core",
          3,
          "Describe how speaking respectfully online shows global citizenship.",
          [
            [
              "principle",
              "Responsible communication",
              "Online words reach people worldwide, so kindness matters.",
            ],
            [
              "context",
              "Examples",
              "Respectful comments build understanding; hurtful ones spread harm.",
            ],
          ],
          [
            ["Online messages can reach people in many countries.", 1, "M"],
            [
              "Respectful speaking builds understanding; hurtful speaking spreads harm.",
              1,
              "M",
            ],
            [
              "Conclude that kind online behaviour is a global responsibility.",
              1,
              "A",
            ],
          ],
          "Respectful online speech reaches worldwide and builds understanding, showing care for global community.",
          {
            commonErrors: [
              "Thinking online words stay local.",
              "Ignoring the harm of disrespect.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l33-c2-q12",
          "challenge",
          4,
          "Your class wants to support people in another country. Suggest two actions and explain how each helps.",
          [
            [
              "context",
              "Global action",
              "Effective actions are realistic, respectful and connected to real needs.",
            ],
            [
              "principle",
              "Global citizenship",
              "Global citizenship combines awareness with responsible action.",
            ],
          ],
          [
            [
              "a",
              "Suggest two realistic actions, such as learning about the culture or supporting fair products.",
              1,
              "M",
            ],
            [
              "a",
              "Give examples like fundraising or raising awareness.",
              1,
              "A",
            ],
            ["b", "Explain how each action helps people there.", 1, "M"],
            [
              "b",
              "Evaluate whether the actions are respectful and effective.",
              1,
              "A",
            ],
          ],
          "(a) Learn about culture or support fair products. (b) These show respect and can provide real support.",
          {
            parts: [
              {
                label: "a",
                prompt: "Suggest two supporting actions.",
                marks: 2,
              },
              { label: "b", prompt: "Explain how each helps.", marks: 2 },
            ],
            commonErrors: [
              "Actions that are unrealistic or disrespectful.",
              "No link to how they help.",
            ],
          },
        ),
        {
          id: "pypss-u3-l33-c2-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Answer the counting questions about global citizenship.",
          parts: [
            {
              label: "a",
              prompt:
                "A class recycles 5 bottles. How many bottles were recycled?",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "3 students each plant 4 trees. How many trees are planted?",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 5 },
              { label: "b", answer: 12 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Global citizenship",
                statement:
                  "Global citizens take small responsible actions for people and the planet.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "The class recycled 5 bottles.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Multiply: 3 students times 4 trees equals 12 trees.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 5 (b) 12",
            commonErrors: [
              "Adding 3 and 4 instead of multiplying.",
              "Miscounting bottles.",
            ],
          },
        },
        mcqQ(
          "pypss-u3-l33-c2-q14",
          "challenge",
          "Why does global citizenship not mean ignoring local needs?",
          [
            ["a", "It does mean ignoring them"],
            ["b", "It means caring about both local and global issues"],
            ["c", "Local needs do not matter"],
            ["d", "Global means only far away"],
          ],
          "b",
          [
            [
              "principle",
              "Global citizenship",
              "Global citizens care about local community and wider world together.",
            ],
          ],
          [
            [
              "Good global citizens balance local responsibility with global awareness.",
              1,
              "B",
            ],
          ],
          "**(b)** It means caring about both local and global issues",
          ["Thinking global citizenship replaces local care."],
        ),
        openQ(
          "pypss-u3-l33-c2-q15",
          "challenge",
          4,
          "Plan one environmental action and one action supporting people elsewhere. Explain how each is realistic and how to evaluate success.",
          [
            [
              "context",
              "Action planning",
              "Effective actions are realistic, respectful and measurable.",
            ],
            [
              "principle",
              "Global citizenship",
              "Global citizenship combines awareness with responsible action.",
            ],
          ],
          [
            [
              "a",
              "Suggest one environmental action, such as saving water or planting trees.",
              1,
              "M",
            ],
            [
              "a",
              "Suggest one action for people, such as learning about a culture or fair trade.",
              1,
              "A",
            ],
            [
              "b",
              "Explain how to evaluate whether the actions worked.",
              1,
              "M",
            ],
            [
              "b",
              "Conclude that realistic, measurable actions are most effective.",
              1,
              "A",
            ],
          ],
          "(a) Save water and learn about another culture. (b) Track water saved or reflect on learning to evaluate.",
          {
            parts: [
              {
                label: "a",
                prompt: "Suggest one action for planet and one for people.",
                marks: 2,
              },
              {
                label: "b",
                prompt: "Explain how to evaluate success.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Unrealistic actions.",
              "No way to measure success.",
            ],
          },
        ),
        mcqQ(
          "pypss-u3-l33-c2-q16",
          "core",
          "What is the best first step to becoming a global citizen?",
          [
            ["a", "Travel to every country"],
            ["b", "Learn about other places and issues, then act responsibly"],
            ["c", "Ignore the world"],
            ["d", "Only buy expensive things"],
          ],
          "b",
          [
            [
              "principle",
              "Global citizenship",
              "Global citizenship begins with awareness and responsible action.",
            ],
          ],
          [
            [
              "Learning first, then acting kindly, builds true global citizenship.",
              1,
              "B",
            ],
          ],
          "**(b)** Learn about other places and issues, then act responsibly",
          ["Thinking travel or money alone makes a global citizen."],
        ),
      ],
    },
  ],
};

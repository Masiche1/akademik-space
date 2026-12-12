import type { Lesson } from "../../../types.ts";
import { mcqQ, openQ } from "../helpers.ts";

export const lesson23: Lesson = {
  id: "pypss-u2-lesson-2-3",
  code: "2-3",
  title: "Movement and Settlement",
  goal: "I CAN explain why people move, describe how settlements grow, and identify how transport connects places.",
  standards: [
    "PYP Social Studies: People and places",
    "PYP transdisciplinary theme: Where We Are in Place and Time",
    "PYP transdisciplinary theme: How We Organize Ourselves",
  ],
  vocabulary: [
    {
      term: "Migration",
      definition: "The movement of people from one place to live in another.",
    },
    {
      term: "Settlement",
      definition: "A place where people live, such as a village, town or city.",
    },
    {
      term: "Push factor",
      definition: "A reason that makes people want to leave a place.",
    },
    {
      term: "Pull factor",
      definition: "A reason that attracts people to a new place.",
    },
    {
      term: "Transport",
      definition:
        "Ways of moving people and goods, such as walking, buses, boats or planes.",
    },
    { term: "Route", definition: "A path or way between places." },
  ],
  concepts: [
    {
      id: "pypss-u2-migration",
      title: "Why people move",
      skill:
        "Explain push and pull factors and describe how movement changes communities.",
      lesson: {
        sections: [
          {
            heading: "Push and pull",
            body: "People move for many reasons. **Push factors** make a place less attractive, such as war, drought or lack of jobs. **Pull factors** attract people to a new place, such as safety, work, schools or family. Most moves involve both.",
          },
          {
            heading: "Movement changes places",
            body: "When people arrive, communities gain new skills, languages and traditions. When people leave, villages may shrink or lose workers. Movement connects places but can also create challenges, so communities need welcoming policies.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypss-u2-l23-c1-q1",
          "foundation",
          "A drought makes farming difficult, so families leave their village. The drought is a:",
          [
            ["a", "Pull factor"],
            ["b", "Push factor"],
            ["c", "Route"],
            ["d", "Settlement"],
          ],
          "b",
          [
            [
              "definition",
              "Push factor",
              "A push factor is a reason people want to leave a place.",
            ],
          ],
          [
            [
              "Drought pushes people away by making the current place harder to live in.",
              1,
              "B",
            ],
          ],
          "**(b)** Push factor",
          ["Reversing push and pull."],
        ),
        openQ(
          "pypss-u2-l23-c1-q2",
          "core",
          2,
          "Give one push factor and one pull factor for migration.",
          [
            [
              "definition",
              "Push and pull",
              "Push factors repel; pull factors attract.",
            ],
          ],
          [
            [
              "Name a push factor such as conflict, drought or poverty.",
              1,
              "M",
            ],
            [
              "Name a pull factor such as jobs, safety, schools or family.",
              1,
              "A",
            ],
          ],
          "Example: war pushes people away; better jobs pull them toward a city.",
          {
            commonErrors: [
              "Naming two push or two pull factors.",
              "Using vague reasons without place context.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l23-c1-q3",
          "challenge",
          3,
          "Explain how migration can benefit both the place people leave and the place they join.",
          [
            [
              "principle",
              "Migration impacts",
              "Movement redistributes skills, ideas and needs across places.",
            ],
            [
              "context",
              "Examples",
              "Remittances or returning migrants can help origin places; newcomers add labour and culture to destinations.",
            ],
          ],
          [
            ["People may send money or share skills back home.", 1, "M"],
            [
              "Destination places gain workers, ideas and cultural richness.",
              1,
              "M",
            ],
            ["Conclude that benefits depend on support and fairness.", 1, "A"],
          ],
          "Migration can bring money and skills back and add workers and ideas to new places, if supported fairly.",
          {
            commonErrors: [
              "Saying migration only harms one side.",
              "Ignoring challenges such as integration.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l23-c1-q4",
          "challenge",
          6,
          "A village loses many young people to a nearby city.",
          [
            [
              "context",
              "Rural-urban movement",
              "Young people often move for education and jobs, affecting both places.",
            ],
            [
              "principle",
              "Balanced development",
              "Communities can respond by creating opportunities and support.",
            ],
          ],
          [
            [
              "a",
              "Name two push factors that might explain the movement.",
              1,
              "M",
            ],
            [
              "a",
              "Examples: few jobs, limited schools or lack of services.",
              1,
              "A",
            ],
            [
              "b",
              "Name two pull factors attracting young people to the city.",
              1,
              "M",
            ],
            [
              "b",
              "Examples: universities, jobs, entertainment or family.",
              1,
              "R",
            ],
            ["c", "Suggest one way the village could reduce the loss.", 1, "M"],
            [
              "c",
              "Example: create local jobs, improve schools or support small businesses.",
              1,
              "A",
            ],
          ],
          "(a) Few jobs, limited schools/services. (b) Universities, jobs, family. (c) Create local jobs or improve services.",
          {
            parts: [
              { label: "a", prompt: "Name two push factors.", marks: 2 },
              { label: "b", prompt: "Name two pull factors.", marks: 2 },
              {
                label: "c",
                prompt: "Suggest one way to reduce the loss.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Only blaming young people.",
              "Suggesting unrealistic solutions without services.",
            ],
          },
        ),
        mcqQ(
          "pypss-u2-l23-c1-q5",
          "foundation",
          "A pull factor is:",
          [
            ["a", "A reason people want to leave a place"],
            ["b", "A reason that attracts people to a new place"],
            ["c", "A type of road"],
            ["d", "A settlement"],
          ],
          "b",
          [
            [
              "definition",
              "Pull factor",
              "A pull factor is a reason that attracts people to a new place.",
            ],
          ],
          [
            [
              "Pull factors like jobs and safety draw people toward a place.",
              1,
              "B",
            ],
          ],
          "**(b)** A reason that attracts people to a new place",
          ["Reversing push and pull."],
        ),
        mcqQ(
          "pypss-u2-l23-c1-q6",
          "foundation",
          "Which is a push factor?",
          [
            ["a", "Better jobs elsewhere"],
            ["b", "War making a place unsafe"],
            ["c", "Family living in the new place"],
            ["d", "Good schools there"],
          ],
          "b",
          [
            [
              "definition",
              "Push factor",
              "A push factor is a reason that makes people want to leave a place.",
            ],
          ],
          [
            [
              "War pushes people away by making the current place unsafe.",
              1,
              "B",
            ],
          ],
          "**(b)** War making a place unsafe",
          ["Confusing attractive reasons with reasons to leave."],
        ),
        mcqQ(
          "pypss-u2-l23-c1-q7",
          "core",
          "Why do most moves involve both push and pull factors?",
          [
            ["a", "They do not involve both"],
            [
              "b",
              "People usually leave difficult places for more attractive ones",
            ],
            ["c", "Only push factors matter"],
            ["d", "Only pull factors matter"],
          ],
          "b",
          [
            [
              "principle",
              "Push and pull",
              "Push factors repel; pull factors attract; most moves use both.",
            ],
          ],
          [
            [
              "People weigh what pushes them away against what pulls them toward a new place.",
              1,
              "B",
            ],
          ],
          "**(b)** People usually leave difficult places for more attractive ones",
          ["Thinking only one kind of factor matters."],
        ),
        mcqQ(
          "pypss-u2-l23-c1-q8",
          "core",
          "When people move to a new community, what might they bring?",
          [
            ["a", "Nothing at all"],
            ["b", "New skills, languages and traditions"],
            ["c", "Only problems"],
            ["d", "Only money"],
          ],
          "b",
          [
            [
              "principle",
              "Migration impacts",
              "Movement connects places by sharing skills, languages and traditions.",
            ],
          ],
          [
            [
              "Newcomers add skills, languages and cultural richness to communities.",
              1,
              "B",
            ],
          ],
          "**(b)** New skills, languages and traditions",
          ["Thinking newcomers only bring problems."],
        ),
        openQ(
          "pypss-u2-l23-c1-q9",
          "foundation",
          2,
          "Name one push factor and one pull factor for migration.",
          [
            [
              "definition",
              "Push and pull",
              "Push factors repel; pull factors attract.",
            ],
          ],
          [
            [
              "Name a push factor, such as conflict, drought or poverty.",
              1,
              "M",
            ],
            ["Name a pull factor, such as jobs, safety or family.", 1, "A"],
          ],
          "Example: war pushes people away; better jobs pull them toward a city.",
          {
            commonErrors: [
              "Naming two push or two pull factors.",
              "Using vague reasons without context.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l23-c1-q10",
          "core",
          3,
          "Explain how migration can change the place people leave.",
          [
            [
              "principle",
              "Migration impacts",
              "When people leave, places can lose workers and skills.",
            ],
          ],
          [
            ["Villages may shrink when many people leave.", 1, "M"],
            ["They can lose workers, ideas and traditions.", 1, "M"],
            [
              "Conclude that communities may respond by creating local opportunities.",
              1,
              "A",
            ],
          ],
          "When people leave, villages can shrink and lose workers, so they may need new local opportunities.",
          {
            commonErrors: [
              "Saying leaving places are unaffected.",
              "Ignoring loss of skills and ideas.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l23-c1-q11",
          "core",
          3,
          "Describe how a student who moved to a new town might feel, and how classmates can help.",
          [
            [
              "context",
              "Newcomers",
              "Moving places can make people feel unsure and different.",
            ],
            [
              "principle",
              "Belonging",
              "Belonging grows when people feel welcomed and valued.",
            ],
          ],
          [
            [
              "Describe a feeling, such as nervousness or missing home.",
              1,
              "M",
            ],
            [
              "Suggest a helping action, such as showing them around or inviting them to join.",
              1,
              "M",
            ],
            ["Explain that welcoming actions help them belong.", 1, "A"],
          ],
          "A new student may feel nervous or miss home; classmates can help by welcoming and including them.",
          {
            commonErrors: [
              "Assuming moving is always exciting.",
              "Ignoring the need for welcome and support.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l23-c1-q12",
          "challenge",
          4,
          "A family moves from a village to a city for work. Consider both places.",
          [
            [
              "context",
              "Rural-urban movement",
              "Moving to a city brings opportunities and challenges for both places.",
            ],
            [
              "principle",
              "Migration impacts",
              "Movement changes skills, needs and opportunities in both places.",
            ],
          ],
          [
            [
              "a",
              "Name one challenge the family might face in the city.",
              1,
              "M",
            ],
            [
              "a",
              "Examples: unfamiliar surroundings, cost of living or missing community.",
              1,
              "A",
            ],
            ["b", "Name one benefit for the village they left.", 1, "M"],
            ["b", "Example: money sent home or skills shared back.", 1, "R"],
          ],
          "(a) Unfamiliarity or cost. (b) Remittances or shared skills can help the village.",
          {
            parts: [
              {
                label: "a",
                prompt: "Name one challenge in the city.",
                marks: 2,
              },
              {
                label: "b",
                prompt: "Name one benefit for the village.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Seeing only benefits or only harms.",
              "Ignoring both places' perspectives.",
            ],
          },
        ),
        {
          id: "pypss-u2-l23-c1-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Answer the counting questions about migration.",
          parts: [
            {
              label: "a",
              prompt:
                "A bus carries 40 people. 15 get off. How many remain on the bus?",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "A family has 3 children. If all 4 family members move, how many people moved?",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 25 },
              { label: "b", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Migration",
                statement:
                  "Migration is the movement of people from one place to live in another.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Subtract: 40 minus 15 equals 25 people.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The family is 3 children plus parents; 4 family members moved.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 25 (b) 4",
            commonErrors: [
              "Adding instead of subtracting.",
              "Counting only the children, not all family members.",
            ],
          },
        },
        mcqQ(
          "pypss-u2-l23-c1-q14",
          "challenge",
          "Why do communities need welcoming policies for newcomers?",
          [
            ["a", "They do not need them"],
            [
              "b",
              "Newcomers bring skills but may face challenges that need support",
            ],
            ["c", "To keep newcomers out"],
            ["d", "To punish them"],
          ],
          "b",
          [
            [
              "principle",
              "Welcoming communities",
              "Movement connects places, but newcomers may need support to belong.",
            ],
          ],
          [
            [
              "Welcoming policies help newcomers contribute while feeling safe and valued.",
              1,
              "B",
            ],
          ],
          "**(b)** Newcomers bring skills but may face challenges that need support",
          ["Thinking newcomers should be excluded or left alone."],
        ),
        openQ(
          "pypss-u2-l23-c1-q15",
          "challenge",
          4,
          "Your town is planning to welcome new families. Suggest two welcoming actions and explain how each helps.",
          [
            [
              "context",
              "Welcoming newcomers",
              "Good welcomes help families feel safe and contribute.",
            ],
            [
              "principle",
              "Belonging",
              "Belonging grows when people feel valued and able to participate.",
            ],
          ],
          [
            [
              "a",
              "Suggest two actions, such as translation help or community events.",
              1,
              "M",
            ],
            [
              "a",
              "Give examples like buddy systems or welcome guides.",
              1,
              "A",
            ],
            [
              "b",
              "Explain how each action helps families belong and contribute.",
              1,
              "M",
            ],
            [
              "b",
              "Evaluate whether the actions are realistic and kind.",
              1,
              "A",
            ],
          ],
          "(a) Translation help or welcome events. (b) These reduce barriers and help families feel valued.",
          {
            parts: [
              {
                label: "a",
                prompt: "Suggest two welcoming actions.",
                marks: 2,
              },
              { label: "b", prompt: "Explain how each helps.", marks: 2 },
            ],
            commonErrors: [
              "Actions that exclude or single out newcomers.",
              "No link to belonging or contribution.",
            ],
          },
        ),
        mcqQ(
          "pypss-u2-l23-c1-q16",
          "core",
          "Which best describes migration?",
          [
            ["a", "Staying in one place forever"],
            ["b", "The movement of people to live in another place"],
            ["c", "Only visiting for a day"],
            ["d", "Building new houses"],
          ],
          "b",
          [
            [
              "definition",
              "Migration",
              "Migration is the movement of people from one place to live in another.",
            ],
          ],
          [
            [
              "Migration means moving to live somewhere new, not just visiting.",
              1,
              "B",
            ],
          ],
          "**(b)** The movement of people to live in another place",
          ["Confusing migration with staying or short visits."],
        ),
      ],
    },
    {
      id: "pypss-u2-settlement-transport",
      title: "Settlements and transport",
      skill:
        "Describe how settlements grow and how transport routes connect places for trade and travel.",
      lesson: {
        sections: [
          {
            heading: "Settlements grow for reasons",
            body: "Settlements begin near water, fertile land, minerals or safe routes. As people arrive, villages may become towns and cities with more homes, jobs and services. Growth brings opportunity but also needs planning.",
          },
          {
            heading: "Transport connects places",
            body: "Roads, rivers, railways and airports move people and goods. **Routes** often follow rivers, valleys or flat land because travel is easier. Good transport helps trade, but it can also bring noise and damage to environments.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypss-u2-l23-c2-q1",
          "foundation",
          "Which is a transport route?",
          [
            ["a", "A mountain"],
            ["b", "A railway line"],
            ["c", "A forest"],
            ["d", "A lake"],
          ],
          "b",
          [
            [
              "definition",
              "Transport",
              "Transport includes ways of moving people and goods, such as roads, railways and rivers.",
            ],
          ],
          [
            [
              "A railway line is made for movement; mountains, forests and lakes are not routes.",
              1,
              "B",
            ],
          ],
          "**(b)** A railway line",
          ["Confusing natural features with transport routes."],
        ),
        openQ(
          "pypss-u2-l23-c2-q2",
          "core",
          2,
          "Describe two reasons settlements grow near rivers or coastlines.",
          [
            [
              "principle",
              "Settlement location",
              "Water provides resources, transport and often fertile land.",
            ],
          ],
          [
            [
              "Water provides drinking water and supports farming or fishing.",
              1,
              "M",
            ],
            ["Rivers and coasts allow boats to move people and goods.", 1, "A"],
          ],
          "Rivers/coasts give water, food and easy transport, helping settlements grow.",
          {
            commonErrors: [
              "Only naming beauty without practical reasons.",
              "Ignoring transport or resources.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l23-c2-q3",
          "challenge",
          3,
          "Explain how transport can both connect and harm communities.",
          [
            [
              "principle",
              "Transport impact",
              "Transport improves access and trade but may create noise, pollution or separation.",
            ],
            [
              "context",
              "Balance",
              "Good planning reduces harm while keeping benefits.",
            ],
          ],
          [
            ["Transport connects places for jobs, schools and trade.", 1, "M"],
            [
              "It can also bring noise, pollution or divide neighbourhoods.",
              1,
              "M",
            ],
            [
              "Conclude that careful planning balances benefits and harms.",
              1,
              "A",
            ],
          ],
          "Transport helps people and goods move, but can harm environments and communities if poorly planned.",
          {
            commonErrors: [
              "Listing only benefits.",
              "Ignoring environmental or social costs.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l23-c2-q4",
          "challenge",
          6,
          "A new road is proposed through a town's green space.",
          [
            [
              "context",
              "Transport planning",
              "Roads improve travel but may remove green space and affect homes.",
            ],
            [
              "principle",
              "Sustainable planning",
              "Good decisions balance movement, environment and community needs.",
            ],
          ],
          [
            ["a", "Name two benefits of the new road.", 1, "M"],
            [
              "a",
              "Examples: faster travel, better emergency access or new jobs.",
              1,
              "A",
            ],
            ["b", "Name two harms the road might cause.", 1, "M"],
            [
              "b",
              "Examples: less green space, noise or harm to habitats.",
              1,
              "R",
            ],
            ["c", "Suggest one planning solution and evaluate it.", 1, "M"],
            [
              "c",
              "Example: use an existing route, add noise barriers or create replacement green space.",
              1,
              "A",
            ],
          ],
          "(a) Faster travel, emergency access, jobs. (b) Less green space, noise, habitat loss. (c) Use existing route or add barriers/green space.",
          {
            parts: [
              { label: "a", prompt: "Name two benefits.", marks: 2 },
              { label: "b", prompt: "Name two harms.", marks: 2 },
              {
                label: "c",
                prompt: "Suggest and evaluate one solution.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Ignoring green space loss.",
              "Suggesting solutions that block all travel.",
            ],
          },
        ),
        mcqQ(
          "pypss-u2-l23-c2-q5",
          "foundation",
          "Why do settlements often begin near water?",
          [
            ["a", "For no reason"],
            ["b", "Water provides resources like drinking water and transport"],
            ["c", "Water is only decorative"],
            ["d", "To avoid the land"],
          ],
          "b",
          [
            [
              "principle",
              "Settlement location",
              "Water provides resources, transport and often fertile land.",
            ],
          ],
          [
            [
              "Water supports drinking, farming, fishing and boat travel.",
              1,
              "B",
            ],
          ],
          "**(b)** Water provides resources like drinking water and transport",
          ["Ignoring the practical benefits of water."],
        ),
        mcqQ(
          "pypss-u2-l23-c2-q6",
          "foundation",
          "A route is:",
          [
            ["a", "A type of building"],
            ["b", "A path or way between places"],
            ["c", "A river only"],
            ["d", "A settlement"],
          ],
          "b",
          [["definition", "Route", "A route is a path or way between places."]],
          [["Routes connect places for travel and trade.", 1, "B"]],
          "**(b)** A path or way between places",
          ["Confusing routes with places or natural features."],
        ),
        mcqQ(
          "pypss-u2-l23-c2-q7",
          "core",
          "Why do transport routes often follow rivers or valleys?",
          [
            ["a", "They are pretty only"],
            ["b", "Travel is easier on flat, open paths"],
            ["c", "There is no reason"],
            ["d", "To avoid roads"],
          ],
          "b",
          [
            [
              "principle",
              "Route planning",
              "Routes follow flat, open land because travel is easier there.",
            ],
          ],
          [
            [
              "Valleys and rivers offer flat paths that are easier to build and travel on.",
              1,
              "B",
            ],
          ],
          "**(b)** Travel is easier on flat, open paths",
          ["Thinking routes are chosen randomly."],
        ),
        mcqQ(
          "pypss-u2-l23-c2-q8",
          "core",
          "What can happen when a village becomes a town?",
          [
            ["a", "Nothing changes"],
            ["b", "More homes, jobs and services appear"],
            ["c", "It disappears completely"],
            ["d", "Only more houses are added"],
          ],
          "b",
          [
            [
              "principle",
              "Settlement growth",
              "Growing settlements gain more homes, jobs and services.",
            ],
          ],
          [
            [
              "As people arrive, settlements add services like shops and schools.",
              1,
              "B",
            ],
          ],
          "**(b)** More homes, jobs and services appear",
          ["Thinking settlements never grow or change."],
        ),
        openQ(
          "pypss-u2-l23-c2-q9",
          "foundation",
          2,
          "Name two reasons settlements grow near water.",
          [
            [
              "principle",
              "Settlement location",
              "Water provides resources, transport and often fertile land.",
            ],
          ],
          [
            ["Name one reason, such as drinking water or fishing.", 1, "M"],
            [
              "Name a second reason, such as boat transport or fertile soil.",
              1,
              "A",
            ],
          ],
          "Examples: drinking water, fishing, boat transport, fertile farmland.",
          {
            commonErrors: [
              "Naming only one reason.",
              "Giving reasons unrelated to water's benefits.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l23-c2-q10",
          "core",
          3,
          "Explain how good transport helps a community.",
          [
            [
              "principle",
              "Transport impact",
              "Transport connects places for jobs, schools and trade.",
            ],
            [
              "context",
              "Benefits",
              "Good transport saves time and helps goods move.",
            ],
          ],
          [
            ["Transport lets people reach work, school and shops.", 1, "M"],
            ["It helps goods and ideas move between places.", 1, "M"],
            [
              "Conclude that good transport makes communities more connected.",
              1,
              "A",
            ],
          ],
          "Good transport connects people to jobs, schools and goods, making communities stronger.",
          {
            commonErrors: [
              "Listing only harms of transport.",
              "Ignoring benefits like access and trade.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l23-c2-q11",
          "core",
          3,
          "Describe one harm transport can cause and one way to reduce it.",
          [
            [
              "principle",
              "Transport impact",
              "Transport can bring noise, pollution or divide neighbourhoods.",
            ],
            [
              "context",
              "Planning",
              "Good planning reduces harm while keeping benefits.",
            ],
          ],
          [
            [
              "Name a harm, such as noise, pollution or splitting a community.",
              1,
              "M",
            ],
            [
              "Suggest a solution, such as noise barriers or a greener route.",
              1,
              "M",
            ],
            [
              "Explain that careful planning balances benefits and harms.",
              1,
              "A",
            ],
          ],
          "For example, a busy road can cause noise; noise barriers or quieter routes can reduce it.",
          {
            commonErrors: [
              "Naming a harm without a solution.",
              "Ignoring that transport also has benefits.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l23-c2-q12",
          "challenge",
          4,
          "A new railway is planned through farmland. Answer the questions.",
          [
            [
              "context",
              "Transport planning",
              "Railways improve travel but may take land and affect farms.",
            ],
            [
              "principle",
              "Sustainable planning",
              "Good decisions balance movement, environment and community needs.",
            ],
          ],
          [
            ["a", "Name two benefits of the railway.", 1, "M"],
            [
              "a",
              "Examples: faster travel, more jobs or easier trade.",
              1,
              "A",
            ],
            ["b", "Name two harms and suggest one solution.", 1, "M"],
            [
              "b",
              "Example: lost farmland or noise can be reduced by a different route or barriers.",
              1,
              "R",
            ],
          ],
          "(a) Faster travel and jobs. (b) Lost farmland or noise; use another route or add barriers.",
          {
            parts: [
              { label: "a", prompt: "Name two benefits.", marks: 2 },
              {
                label: "b",
                prompt: "Name two harms and one solution.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Ignoring farmland loss.",
              "Listing harms without any solution.",
            ],
          },
        ),
        {
          id: "pypss-u2-l23-c2-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Answer the counting questions about transport.",
          parts: [
            {
              label: "a",
              prompt:
                "A train travels 60 km in 1 hour. How many kilometres does it travel?",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "A bus route has 12 stops. 4 new stops are added. How many stops total?",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 60 },
              { label: "b", answer: 16 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Transport",
                statement:
                  "Transport includes ways of moving people and goods, such as roads, railways and rivers.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "The train travels 60 kilometres in the hour.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Add the stops: 12 plus 4 equals 16 stops.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 60 (b) 16",
            commonErrors: [
              "Overcomplicating part a.",
              "Forgetting to add the new stops.",
            ],
          },
        },
        mcqQ(
          "pypss-u2-l23-c2-q14",
          "challenge",
          "Why might a new road be both good and bad for a neighbourhood?",
          [
            ["a", "It is only good"],
            ["b", "It improves travel but may bring noise and divide the area"],
            ["c", "It is only bad"],
            ["d", "It has no effect"],
          ],
          "b",
          [
            [
              "principle",
              "Transport impact",
              "Transport improves access and trade but may create noise, pollution or separation.",
            ],
          ],
          [
            [
              "Roads help travel but can harm peace and community if poorly planned.",
              1,
              "B",
            ],
          ],
          "**(b)** It improves travel but may bring noise and divide the area",
          ["Seeing only benefits or only harms."],
        ),
        openQ(
          "pypss-u2-l23-c2-q15",
          "challenge",
          4,
          "Plan a new bus route for your town. Describe two stops it should serve and explain why.",
          [
            [
              "context",
              "Route planning",
              "Good routes serve real community needs like schools and markets.",
            ],
            [
              "principle",
              "Transport impact",
              "Routes should connect places people need to reach.",
            ],
          ],
          [
            [
              "a",
              "Name two important stops, such as a school or market.",
              1,
              "M",
            ],
            ["a", "Give examples like a clinic or sports field.", 1, "A"],
            [
              "b",
              "Explain why each stop serves a real community need.",
              1,
              "M",
            ],
            [
              "b",
              "Evaluate whether the route is realistic and helpful.",
              1,
              "A",
            ],
          ],
          "(a) School and market stops. (b) These connect people to learning and daily needs.",
          {
            parts: [
              {
                label: "a",
                prompt: "Name two stops the route should serve.",
                marks: 2,
              },
              { label: "b", prompt: "Explain why each stop helps.", marks: 2 },
            ],
            commonErrors: [
              "Stops that serve no real need.",
              "Not linking stops to community needs.",
            ],
          },
        ),
        mcqQ(
          "pypss-u2-l23-c2-q16",
          "core",
          "Which is an example of transport connecting places for trade?",
          [
            ["a", "A mountain"],
            ["b", "Boats carrying goods between ports"],
            ["c", "A forest"],
            ["d", "A lake alone"],
          ],
          "b",
          [
            [
              "definition",
              "Transport",
              "Transport includes ways of moving people and goods, such as boats and roads.",
            ],
          ],
          [["Boats moving goods between ports is trade transport.", 1, "B"]],
          "**(b)** Boats carrying goods between ports",
          ["Confusing natural features with transport."],
        ),
      ],
    },
  ],
};

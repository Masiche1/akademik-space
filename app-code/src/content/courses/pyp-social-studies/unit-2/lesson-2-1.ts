import type { Lesson } from "../../../types.ts";
import { mcqQ, openQ } from "../helpers.ts";

export const lesson21: Lesson = {
  id: "pypss-u2-lesson-2-1",
  code: "2-1",
  title: "Maps and Our Local Place",
  goal: "I CAN read simple maps, use symbols and directions, and describe important places in my community.",
  standards: [
    "PYP Social Studies: People and places",
    "PYP transdisciplinary theme: Where We Are in Place and Time",
    "PYP approaches to learning: Research",
  ],
  vocabulary: [
    {
      term: "Map",
      definition:
        "A drawing that shows places, features and directions from above.",
    },
    {
      term: "Symbol",
      definition: "A sign or picture that stands for something on a map.",
    },
    {
      term: "Landmark",
      definition:
        "A well-known place or feature used to help people find their way.",
    },
    {
      term: "Compass rose",
      definition:
        "A map key showing directions such as north, south, east and west.",
    },
    {
      term: "Scale",
      definition:
        "A way of showing how distances on a map relate to real distances.",
    },
    {
      term: "Community",
      definition: "The people and places connected to a local area.",
    },
  ],
  concepts: [
    {
      id: "pypss-u2-map-skills",
      title: "Maps, symbols and directions",
      skill:
        "Interpret simple maps using symbols, legends, compass directions and landmarks.",
      lesson: {
        sections: [
          {
            heading: "Maps are bird's-eye views",
            body: "A **map** shows places from above, like looking down from a tall building. It simplifies reality so we can see roads, rivers, buildings and parks at the same time. Every map needs a **title**, a **legend** and usually a **compass rose**.",
          },
          {
            heading: "Symbols and directions help",
            body: "Symbols stand for real things: a cross may show a hospital, a tree a park, blue lines water. The compass rose tells us **north, south, east and west**. Landmarks such as a tower or school help us connect the map to the real world.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypss-u2-l21-c1-q1",
          "foundation",
          "What is the main purpose of a map?",
          [
            ["a", "To show the colours of buildings"],
            ["b", "To represent places and features from above"],
            ["c", "To tell stories only"],
            ["d", "To list every person's name"],
          ],
          "b",
          [
            [
              "definition",
              "Map",
              "A map is a simplified bird's-eye representation of places and features.",
            ],
          ],
          [
            [
              "Maps show locations and relationships from above, not just colours or stories.",
              1,
              "B",
            ],
          ],
          "**(b)** To represent places and features from above",
          ["Thinking maps are photographs or lists."],
        ),
        openQ(
          "pypss-u2-l21-c1-q2",
          "core",
          2,
          "Explain what a legend does on a map.",
          [
            [
              "definition",
              "Legend",
              "A legend explains the symbols and colours used on a map.",
            ],
          ],
          [
            ["It matches each symbol to its real meaning.", 1, "M"],
            [
              "Without it, viewers might guess incorrectly what a symbol represents.",
              1,
              "A",
            ],
          ],
          "A legend tells the reader what each map symbol stands for.",
          {
            commonErrors: [
              "Confusing legend with compass rose.",
              "Saying it shows distances only.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l21-c1-q3",
          "challenge",
          3,
          "Explain why landmarks are useful when giving directions.",
          [
            [
              "principle",
              "Landmarks",
              "Landmarks are memorable places that connect map knowledge to real navigation.",
            ],
            [
              "context",
              "Directions",
              "People remember 'turn at the big tree' more easily than abstract coordinates.",
            ],
          ],
          [
            ["Landmarks are easy to see and remember.", 1, "M"],
            [
              "They help travellers check whether they are on the right path.",
              1,
              "M",
            ],
            [
              "Conclude that landmarks make directions clearer and safer.",
              1,
              "A",
            ],
          ],
          "Landmarks are visible reference points that help people confirm their route and avoid mistakes.",
          {
            commonErrors: [
              "Listing landmarks without explaining navigation.",
              "Ignoring that landmarks must be visible and stable.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l21-c1-q4",
          "challenge",
          6,
          "Use this map description to answer the questions.\n\nA school map shows the playground south of the hall. The library is east of the hall. A river runs along the west side, and a large oak tree marks the entrance.",
          [
            [
              "context",
              "Map reading",
              "Direction words and landmarks must be connected to the map description.",
            ],
            [
              "skill",
              "Spatial reasoning",
              "Use north-south-east-west and landmarks to locate places.",
            ],
          ],
          [
            ["a", "Name the place directly south of the hall.", 1, "M"],
            ["a", "Answer: the playground.", 1, "A"],
            ["b", "Name the place directly east of the hall.", 1, "M"],
            ["b", "Answer: the library.", 1, "A"],
            [
              "c",
              "Explain how the oak tree and river help someone find their way.",
              1,
              "M",
            ],
            [
              "c",
              "The oak marks the entrance and the river shows the western boundary, so both are useful references.",
              1,
              "R",
            ],
          ],
          "(a) Playground. (b) Library. (c) Oak marks the entrance; river marks the west side.",
          {
            parts: [
              {
                label: "a",
                prompt: "Name the place south of the hall.",
                marks: 2,
              },
              {
                label: "b",
                prompt: "Name the place east of the hall.",
                marks: 2,
              },
              {
                label: "c",
                prompt: "Explain how two features help navigation.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Mixing east and west.",
              "Ignoring the landmark descriptions.",
            ],
          },
        ),
        mcqQ(
          "pypss-u2-l21-c1-q5",
          "foundation",
          "What does a legend on a map do?",
          [
            ["a", "Shows the map's title"],
            ["b", "Explains what each symbol means"],
            ["c", "Shows real distances"],
            ["d", "Lists people's names"],
          ],
          "b",
          [
            [
              "definition",
              "Legend",
              "A legend explains the symbols and colours used on a map.",
            ],
          ],
          [["The legend matches each symbol to its real meaning.", 1, "B"]],
          "**(b)** Explains what each symbol means",
          ["Confusing the legend with the compass rose or title."],
        ),
        mcqQ(
          "pypss-u2-l21-c1-q6",
          "foundation",
          "A compass rose on a map shows:",
          [
            ["a", "The map's colours"],
            ["b", "Directions such as north, south, east and west"],
            ["c", "Map symbols"],
            ["d", "The scale"],
          ],
          "b",
          [
            [
              "definition",
              "Compass rose",
              "A compass rose is a map key showing directions such as north, south, east and west.",
            ],
          ],
          [["The compass rose tells us the four main directions.", 1, "B"]],
          "**(b)** Directions such as north, south, east and west",
          ["Mixing up the compass rose with the legend."],
        ),
        mcqQ(
          "pypss-u2-l21-c1-q7",
          "core",
          "What is a landmark?",
          [
            ["a", "A symbol on a map only"],
            ["b", "A well-known place used to help people find their way"],
            ["c", "A type of map"],
            ["d", "A compass"],
          ],
          "b",
          [
            [
              "definition",
              "Landmark",
              "A landmark is a well-known place or feature used to help people find their way.",
            ],
          ],
          [
            [
              "Landmarks like towers or schools connect the map to the real world.",
              1,
              "B",
            ],
          ],
          "**(b)** A well-known place used to help people find their way",
          ["Confusing landmarks with symbols or map parts."],
        ),
        mcqQ(
          "pypss-u2-l21-c1-q8",
          "core",
          "Why do maps usually show places from above?",
          [
            ["a", "To make them look nice"],
            ["b", "To show many places and their relationships at once"],
            ["c", "To hide details"],
            ["d", "For no particular reason"],
          ],
          "b",
          [
            [
              "definition",
              "Map",
              "A map is a simplified bird's-eye representation of places and features.",
            ],
          ],
          [
            [
              "A bird's-eye view lets us see roads, rivers and buildings together.",
              1,
              "B",
            ],
          ],
          "**(b)** To show many places and their relationships at once",
          ["Thinking maps are photographs taken at ground level."],
        ),
        openQ(
          "pypss-u2-l21-c1-q9",
          "foundation",
          2,
          "Name two things every good map should have.",
          [
            [
              "definition",
              "Map features",
              "Maps need a title, a legend and usually a compass rose.",
            ],
          ],
          [
            ["Name one feature, such as a title or legend.", 1, "M"],
            ["Name a second feature, such as a compass rose or scale.", 1, "A"],
          ],
          "Examples: title, legend, compass rose, labels or scale.",
          {
            commonErrors: [
              "Naming only one feature.",
              "Listing things maps do not need.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l21-c1-q10",
          "core",
          3,
          "Explain why symbols are useful on a map.",
          [
            [
              "principle",
              "Map symbols",
              "Symbols stand for real things so maps can show lots of information simply.",
            ],
            [
              "context",
              "Examples",
              "A cross may mean hospital, blue lines water, a tree a park.",
            ],
          ],
          [
            ["Symbols let a map show many places without crowding it.", 1, "M"],
            [
              "They work across languages because pictures are easy to recognise.",
              1,
              "M",
            ],
            [
              "Conclude that symbols make maps clearer and easier to use.",
              1,
              "A",
            ],
          ],
          "Symbols simplify real places into easy-to-read signs, making maps useful for everyone.",
          {
            commonErrors: [
              "Saying symbols are just decoration.",
              "Forgetting that the legend explains them.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l21-c1-q11",
          "core",
          3,
          "Describe how you would use a landmark to give directions to your school.",
          [
            [
              "principle",
              "Landmarks",
              "Landmarks are memorable places that connect map knowledge to real navigation.",
            ],
            [
              "context",
              "Directions",
              "People remember 'turn at the big tree' more easily than abstract instructions.",
            ],
          ],
          [
            [
              "Choose a visible landmark, such as a shop or tower near the school.",
              1,
              "M",
            ],
            [
              "Describe the route using it, such as 'turn left at the tower'.",
              1,
              "M",
            ],
            [
              "Explain that landmarks help the listener check they are on the right path.",
              1,
              "A",
            ],
          ],
          "For example, 'Walk past the shop, turn right at the big tree, and the school is on your left.'",
          {
            commonErrors: [
              "Using directions with no landmarks.",
              "Choosing landmarks that are hard to see.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l21-c1-q12",
          "challenge",
          4,
          "A tourist is lost near the school. Map facts: the playground is south of the hall, the library is east of the hall, a large oak marks the entrance, and a river runs along the west side. Answer the questions.",
          [
            [
              "context",
              "Map reading",
              "Direction words and landmarks connect the map to real places.",
            ],
            [
              "skill",
              "Spatial reasoning",
              "Use north-south-east-west and landmarks to locate places.",
            ],
          ],
          [
            ["a", "Name the place directly south of the hall.", 1, "M"],
            ["a", "Answer: the playground.", 1, "A"],
            [
              "b",
              "Explain how the oak tree helps the tourist find the entrance.",
              1,
              "M",
            ],
            [
              "b",
              "The oak is a visible landmark marking where to enter.",
              1,
              "R",
            ],
          ],
          "(a) Playground. (b) The oak marks the entrance so the tourist can find it.",
          {
            parts: [
              {
                label: "a",
                prompt: "Name the place south of the hall.",
                marks: 2,
              },
              { label: "b", prompt: "Explain how the oak helps.", marks: 2 },
            ],
            commonErrors: [
              "Mixing up directions.",
              "Ignoring the landmark description.",
            ],
          },
        ),
        {
          id: "pypss-u2-l21-c1-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Answer the counting questions about maps.",
          parts: [
            {
              label: "a",
              prompt:
                "How many main directions does a compass rose usually show: north, south, east, west?",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "A walk to the park takes 30 minutes there and 30 minutes back. How many minutes in total?",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 4 },
              { label: "b", answer: 60 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Compass rose",
                statement:
                  "A compass rose shows directions such as north, south, east and west.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Count the directions: north, south, east, west = 4.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Add the journey: 30 plus 30 equals 60 minutes.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 4 (b) 60",
            commonErrors: [
              "Forgetting one compass direction.",
              "Forgetting to add the return journey.",
            ],
          },
        },
        mcqQ(
          "pypss-u2-l21-c1-q14",
          "challenge",
          "A map shows the school between a park and a river. What is the best use of this map?",
          [
            ["a", "To colour in buildings"],
            ["b", "To plan a route and understand where places are"],
            ["c", "To tell stories only"],
            ["d", "To count people"],
          ],
          "b",
          [
            [
              "principle",
              "Map purpose",
              "Maps show locations and relationships so people can plan and navigate.",
            ],
          ],
          [
            [
              "Using the map to plan routes and see relationships is its main purpose.",
              1,
              "B",
            ],
          ],
          "**(b)** To plan a route and understand where places are",
          ["Using a map for decoration or counting instead of navigation."],
        ),
        openQ(
          "pypss-u2-l21-c1-q15",
          "challenge",
          4,
          "Imagine drawing a simple map of your classroom. Answer the questions.",
          [
            [
              "skill",
              "Map creation",
              "A simple map needs places, symbols and a legend.",
            ],
            [
              "context",
              "Classroom map",
              "Students can map desks, door, board and windows.",
            ],
          ],
          [
            [
              "a",
              "Name two places or features in your classroom to map.",
              1,
              "M",
            ],
            [
              "a",
              "Examples: door, teacher's desk, windows or book corner.",
              1,
              "A",
            ],
            [
              "b",
              "Choose two symbols and explain what each stands for.",
              1,
              "M",
            ],
            [
              "b",
              "Example: a square for the board and a door shape for the door.",
              1,
              "A",
            ],
          ],
          "(a) Door, board, windows, book corner. (b) Any clear symbols matched to real features.",
          {
            parts: [
              {
                label: "a",
                prompt: "Name two classroom features to map.",
                marks: 2,
              },
              {
                label: "b",
                prompt: "Choose two symbols and explain them.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Choosing symbols without a legend.",
              "Forgetting real classroom features.",
            ],
          },
        ),
        mcqQ(
          "pypss-u2-l21-c1-q16",
          "core",
          "The scale on a map helps you:",
          [
            ["a", "Understand real distances between places"],
            ["b", "Read the symbols"],
            ["c", "Find north"],
            ["d", "See the map's colours"],
          ],
          "a",
          [
            [
              "definition",
              "Scale",
              "A scale shows how distances on a map relate to real distances.",
            ],
          ],
          [["Scale connects map distances to real-world distances.", 1, "B"]],
          "**(a)** Understand real distances between places",
          ["Confusing scale with legend or compass rose."],
        ),
      ],
    },
    {
      id: "pypss-u2-local-places",
      title: "Important places in a community",
      skill:
        "Identify key places such as homes, schools, shops, services and green spaces and explain their roles.",
      lesson: {
        sections: [
          {
            heading: "Places have jobs",
            body: "Every community has places with purposes: homes for living, schools for learning, shops for goods, clinics for health, parks for play and roads for travel. A place is not just a building; it supports the needs of people.",
          },
          {
            heading: "Places change over time",
            body: "Communities grow and change. A field may become a playground, or a small shop may become a library. Changes happen because people's needs change, so places must be planned carefully.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypss-u2-l21-c2-q1",
          "foundation",
          "Which place is mainly used for learning?",
          [
            ["a", "Park"],
            ["b", "School"],
            ["c", "Market stall"],
            ["d", "Bus stop"],
          ],
          "b",
          [
            [
              "context",
              "Place purpose",
              "A school is a place designed for teaching and learning.",
            ],
          ],
          [["Schools provide lessons, teachers and learning spaces.", 1, "B"]],
          "**(b)** School",
          ["Choosing a place by location rather than purpose."],
        ),
        openQ(
          "pypss-u2-l21-c2-q2",
          "core",
          2,
          "Describe the role of two different community places.",
          [
            [
              "principle",
              "Place purpose",
              "Each place supports a different community need.",
            ],
          ],
          [
            ["Name a place and its role, such as clinic for health.", 1, "M"],
            [
              "Name a second place and role, such as park for recreation or market for food.",
              1,
              "A",
            ],
          ],
          "Examples: school for learning, clinic for health care, park for play, market for buying food.",
          {
            commonErrors: [
              "Repeating the same place twice.",
              "Giving a place without its purpose.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l21-c2-q3",
          "challenge",
          3,
          "Explain why communities need a mix of places rather than only houses.",
          [
            [
              "principle",
              "Community needs",
              "People need places to learn, work, buy goods, stay healthy and relax.",
            ],
            [
              "context",
              "Balance",
              "Too many houses without services makes daily life difficult.",
            ],
          ],
          [
            ["Different needs require different places.", 1, "M"],
            ["A mix supports learning, health, shopping and leisure.", 1, "M"],
            [
              "Conclude that balanced places make a community functional and pleasant.",
              1,
              "A",
            ],
          ],
          "Communities need schools, shops, health services and parks as well as homes so people can meet all their needs.",
          {
            commonErrors: [
              "Saying only homes matter.",
              "Ignoring health or learning needs.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l21-c2-q4",
          "challenge",
          6,
          "A town wants to turn an empty field into either a car park or a park.",
          [
            [
              "context",
              "Land use decision",
              "Land use choices affect health, environment and community life.",
            ],
            [
              "principle",
              "Stakeholder balance",
              "Decisions should weigh different needs, including children, shoppers and residents.",
            ],
          ],
          [
            ["a", "Name two groups affected by the choice.", 1, "M"],
            [
              "a",
              "Examples: residents, children, shopkeepers, drivers or older people.",
              1,
              "A",
            ],
            ["b", "Explain one benefit of each option.", 1, "M"],
            [
              "b",
              "Car park helps drivers; park helps health, play and environment.",
              1,
              "R",
            ],
            ["c", "Suggest a possible compromise and evaluate it.", 1, "M"],
            [
              "c",
              "Example: keep part as park and part as car park, or build a park near shops.",
              1,
              "A",
            ],
          ],
          "(a) Residents, children, drivers, shopkeepers. (b) Car park aids drivers; park aids health and play. (c) Split use or combine services.",
          {
            parts: [
              { label: "a", prompt: "Name two affected groups.", marks: 2 },
              {
                label: "b",
                prompt: "Explain one benefit of each option.",
                marks: 2,
              },
              {
                label: "c",
                prompt: "Suggest and evaluate a compromise.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Choosing one side without considering others.",
              "Suggesting compromise that ignores safety or access.",
            ],
          },
        ),
        mcqQ(
          "pypss-u2-l21-c2-q5",
          "foundation",
          "Which place is mainly used for health care?",
          [
            ["a", "Park"],
            ["b", "Clinic"],
            ["c", "Market stall"],
            ["d", "Bus stop"],
          ],
          "b",
          [
            [
              "context",
              "Place purpose",
              "A clinic is a place designed for health care.",
            ],
          ],
          [["Clinics provide doctors, nurses and medical care.", 1, "B"]],
          "**(b)** Clinic",
          ["Choosing a place by location rather than purpose."],
        ),
        mcqQ(
          "pypss-u2-l21-c2-q6",
          "foundation",
          "What is the role of a park in a community?",
          [
            ["a", "To sell food"],
            ["b", "To provide space for play and relaxation"],
            ["c", "To teach lessons"],
            ["d", "To fix cars"],
          ],
          "b",
          [
            [
              "principle",
              "Place purpose",
              "Each place supports a different community need.",
            ],
          ],
          [["Parks give people space to play, exercise and relax.", 1, "B"]],
          "**(b)** To provide space for play and relaxation",
          ["Confusing parks with shops or schools."],
        ),
        mcqQ(
          "pypss-u2-l21-c2-q7",
          "core",
          "Why do communities need different kinds of places?",
          [
            ["a", "They do not need different places"],
            [
              "b",
              "People have different needs like learning, health and shopping",
            ],
            ["c", "Only houses matter"],
            ["d", "Places are only for decoration"],
          ],
          "b",
          [
            [
              "principle",
              "Community needs",
              "People need places to learn, work, buy goods, stay healthy and relax.",
            ],
          ],
          [["Different needs require different places to be met.", 1, "B"]],
          "**(b)** People have different needs like learning, health and shopping",
          ["Thinking one type of place is enough."],
        ),
        mcqQ(
          "pypss-u2-l21-c2-q8",
          "core",
          "A field near town could become a playground. What does this show?",
          [
            ["a", "Places never change"],
            ["b", "Places can change as community needs change"],
            ["c", "Fields are useless"],
            ["d", "Playgrounds are bad"],
          ],
          "b",
          [
            [
              "principle",
              "Places change",
              "Communities grow and change, so land uses change too.",
            ],
          ],
          [
            [
              "The field becoming a playground shows places adapt to new needs.",
              1,
              "B",
            ],
          ],
          "**(b)** Places can change as community needs change",
          ["Thinking places stay the same forever."],
        ),
        openQ(
          "pypss-u2-l21-c2-q9",
          "foundation",
          2,
          "Name two community places and describe each one's role.",
          [
            [
              "principle",
              "Place purpose",
              "Each place supports a different community need.",
            ],
          ],
          [
            [
              "Name one place and its role, such as school for learning.",
              1,
              "M",
            ],
            [
              "Name a second place and role, such as market for food or park for play.",
              1,
              "A",
            ],
          ],
          "Examples: school for learning, clinic for health, park for play, market for food.",
          {
            commonErrors: [
              "Naming the same place twice.",
              "Giving a place without its role.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l21-c2-q10",
          "core",
          3,
          "Explain why a mix of places makes a community work well.",
          [
            [
              "principle",
              "Community needs",
              "People need places to learn, work, buy goods, stay healthy and relax.",
            ],
            [
              "context",
              "Balance",
              "Too many houses without services makes daily life difficult.",
            ],
          ],
          [
            ["Different needs require different places.", 1, "M"],
            ["A mix supports learning, health, shopping and leisure.", 1, "M"],
            [
              "Conclude that balanced places make life convenient and pleasant.",
              1,
              "A",
            ],
          ],
          "A mix of schools, shops, clinics and parks lets people meet all their daily needs.",
          {
            commonErrors: [
              "Saying only homes matter.",
              "Ignoring health or learning needs.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l21-c2-q11",
          "core",
          3,
          "Describe a change in your community and explain how it affected people.",
          [
            [
              "context",
              "Community change",
              "Places and services change as communities grow.",
            ],
            [
              "principle",
              "Place purpose",
              "Each change affects how people meet their needs.",
            ],
          ],
          [
            [
              "Name a real or imagined change, such as a new shop or playground.",
              1,
              "M",
            ],
            ["Explain who it helps, such as families or workers.", 1, "M"],
            ["Conclude that changes should meet community needs.", 1, "A"],
          ],
          "For example, a new playground gives children a safe place to play and helps families.",
          {
            commonErrors: [
              "Describing change without effects.",
              "Ignoring who benefits or loses out.",
            ],
          },
        ),
        openQ(
          "pypss-u2-l21-c2-q12",
          "challenge",
          4,
          "The town wants to turn an empty field into either a car park or a park. Answer the questions.",
          [
            [
              "context",
              "Land use decision",
              "Land use choices affect health, environment and community life.",
            ],
            [
              "principle",
              "Stakeholder balance",
              "Decisions should weigh different needs of residents and visitors.",
            ],
          ],
          [
            ["a", "Name one benefit of each option.", 1, "M"],
            [
              "a",
              "Car park helps drivers; park helps health and play.",
              1,
              "A",
            ],
            ["b", "Suggest a compromise and explain why it helps.", 1, "M"],
            [
              "b",
              "Example: split the field or build a park near shops so both needs are met.",
              1,
              "R",
            ],
          ],
          "(a) Car park aids drivers; park aids health and play. (b) Splitting use meets more needs.",
          {
            parts: [
              {
                label: "a",
                prompt: "Name one benefit of each option.",
                marks: 2,
              },
              {
                label: "b",
                prompt: "Suggest and explain a compromise.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Choosing one side without considering others.",
              "Suggesting a compromise that meets no needs.",
            ],
          },
        ),
        {
          id: "pypss-u2-l21-c2-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Answer the counting questions about community places.",
          parts: [
            {
              label: "a",
              prompt:
                "A community has 3 schools, 2 clinics and 1 park. How many community places are listed?",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "A street has 5 shops. 2 close down. How many shops remain?",
              marks: 1,
            },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 6 },
              { label: "b", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Community",
                statement:
                  "A community is the people and places connected to a local area.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Add the places: 3 + 2 + 1 = 6.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Subtract the closures: 5 minus 2 equals 3 shops.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 6 (b) 3",
            commonErrors: [
              "Forgetting to add all place types.",
              "Adding 5 and 2 instead of subtracting.",
            ],
          },
        },
        mcqQ(
          "pypss-u2-l21-c2-q14",
          "challenge",
          "Why should community decisions consider many groups of people?",
          [
            ["a", "Only adults' needs matter"],
            ["b", "Different groups have different needs from places"],
            ["c", "Everyone wants exactly the same"],
            ["d", "Decisions are always easy"],
          ],
          "b",
          [
            [
              "principle",
              "Stakeholder balance",
              "Different groups experience places differently, so all voices matter.",
            ],
          ],
          [
            [
              "Children, workers and residents may need different things from the same place.",
              1,
              "B",
            ],
          ],
          "**(b)** Different groups have different needs from places",
          ["Letting only one group decide."],
        ),
        openQ(
          "pypss-u2-l21-c2-q15",
          "challenge",
          4,
          "Propose one new place your community needs. Explain who benefits and why.",
          [
            [
              "context",
              "Community planning",
              "New places should meet real needs of many people.",
            ],
            [
              "principle",
              "Community needs",
              "Places should support learning, health, work or leisure needs.",
            ],
          ],
          [
            [
              "a",
              "Propose a realistic place, such as a library, clinic or playground.",
              1,
              "M",
            ],
            [
              "a",
              "Name the groups it would help, such as children or workers.",
              1,
              "A",
            ],
            [
              "b",
              "Explain why this place meets a real community need.",
              1,
              "M",
            ],
            [
              "b",
              "Evaluate whether it is realistic and fair for the community.",
              1,
              "A",
            ],
          ],
          "For example, a library helps students and families learn; it is realistic if the community supports it.",
          {
            parts: [
              {
                label: "a",
                prompt: "Propose a place and name who benefits.",
                marks: 2,
              },
              {
                label: "b",
                prompt: "Explain why it meets a need and is fair.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Proposing a place nobody needs.",
              "Ignoring costs or fairness.",
            ],
          },
        ),
        mcqQ(
          "pypss-u2-l21-c2-q16",
          "core",
          "Which place would most help a community stay healthy?",
          [
            ["a", "Shopping centre"],
            ["b", "Park or sports field"],
            ["c", "Car park"],
            ["d", "Warehouse"],
          ],
          "b",
          [
            [
              "context",
              "Place purpose",
              "Parks and sports fields support exercise and wellbeing.",
            ],
          ],
          [
            [
              "Green spaces and sports fields encourage physical activity and health.",
              1,
              "B",
            ],
          ],
          "**(b)** Park or sports field",
          ["Choosing places for shopping or storage instead of health."],
        ),
      ],
    },
  ],
};

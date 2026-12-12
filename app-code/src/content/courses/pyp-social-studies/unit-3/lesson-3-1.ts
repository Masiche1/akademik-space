import type { Lesson } from "../../../types.ts";
import { mcqQ, openQ } from "../helpers.ts";

export const lesson31: Lesson = {
  id: "pypss-u3-lesson-3-1",
  code: "3-1",
  title: "Sequencing Events Through Time",
  goal: "I CAN order events using time words, create simple timelines and explain how past events connect to the present.",
  standards: [
    "PYP Social Studies: People and time, place and space",
    "PYP transdisciplinary theme: Where We Are in Place and Time",
    "PYP approaches to learning: Thinking",
  ],
  vocabulary: [
    { term: "Chronology", definition: "The order in which events happen." },
    {
      term: "Sequence",
      definition: "The arrangement of events from first to last.",
    },
    {
      term: "Timeline",
      definition: "A line or chart that shows events in time order.",
    },
    { term: "Before", definition: "Earlier than another event." },
    { term: "After", definition: "Later than another event." },
    { term: "Present", definition: "The time that is happening now." },
  ],
  concepts: [
    {
      id: "pypss-u3-chronology",
      title: "Chronology and sequence",
      skill:
        "Order everyday and historical events using time words and simple timelines.",
      lesson: {
        sections: [
          {
            heading: "Time has order",
            body: "Events happen in a sequence: morning comes before afternoon, planting before harvest, cause before effect. Words such as **before, after, first, then, finally** help us explain the order. Getting the order right prevents confusion.",
          },
          {
            heading: "Timelines make time visible",
            body: "A **timeline** places events along a line, often from past to present. Personal timelines might show birthdays or first days of school; historical timelines might show inventions or leaders. Timelines help us see patterns and change.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypss-u3-l31-c1-q1",
          "foundation",
          "Which word tells that one event happens earlier than another?",
          [
            ["a", "After"],
            ["b", "Before"],
            ["c", "Finally"],
            ["d", "Simultaneously"],
          ],
          "b",
          [["definition", "Before", "Before means earlier in time."]],
          [["'Before' marks an event as earlier than another.", 1, "B"]],
          "**(b)** Before",
          ["Confusing before with after."],
        ),
        openQ(
          "pypss-u3-l31-c1-q2",
          "core",
          2,
          "Put these events in order and name the first event: waking up, eating breakfast, going to school.",
          [
            [
              "principle",
              "Sequence",
              "Events must be arranged in the order they normally happen.",
            ],
          ],
          [
            ["Wake up first.", 1, "M"],
            ["Then eat breakfast before going to school.", 1, "A"],
          ],
          "Wake up → eat breakfast → go to school.",
          {
            commonErrors: [
              "Putting school before breakfast.",
              "Not naming the first event.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l31-c1-q3",
          "challenge",
          3,
          "Explain why timelines are useful for understanding history.",
          [
            [
              "principle",
              "Timeline purpose",
              "Timelines show order, duration and change over time.",
            ],
            [
              "context",
              "History",
              "Students can see how inventions, wars or leaders relate to each other.",
            ],
          ],
          [
            [
              "They show which events happened first and which followed.",
              1,
              "M",
            ],
            ["They help compare events from different periods.", 1, "M"],
            [
              "Conclude that timelines reveal patterns and causes over time.",
              1,
              "A",
            ],
          ],
          "Timelines order events, show duration and reveal how past events connect to later developments.",
          {
            commonErrors: [
              "Saying timelines only list dates.",
              "Ignoring the visual comparison they provide.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l31-c1-q4",
          "challenge",
          6,
          "Create a timeline for a class invention project.",
          [
            [
              "skill",
              "Timeline construction",
              "A timeline needs a time scale, ordered events and clear labels.",
            ],
            [
              "context",
              "Project example",
              "Students might list brainstorm, design, build and test.",
            ],
          ],
          [
            [
              "a",
              "Name two events that must come before the final test.",
              1,
              "M",
            ],
            ["a", "Examples: brainstorm/design and build.", 1, "A"],
            ["b", "Explain why 'test' should be near the end.", 1, "M"],
            [
              "b",
              "Testing checks whether earlier steps worked and may lead to improvements.",
              1,
              "R",
            ],
            [
              "c",
              "Suggest one event to add after testing and explain why.",
              1,
              "M",
            ],
            [
              "c",
              "Example: improve or present, because testing may reveal changes needed.",
              1,
              "A",
            ],
          ],
          "(a) Brainstorm/design and build. (b) Testing checks earlier work. (c) Improve/present after testing.",
          {
            parts: [
              { label: "a", prompt: "Name two pre-test events.", marks: 2 },
              {
                label: "b",
                prompt: "Explain why testing comes late.",
                marks: 2,
              },
              {
                label: "c",
                prompt: "Suggest one post-test event and explain.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Testing before building.",
              "Ignoring possible improvements after testing.",
            ],
          },
        ),
        mcqQ(
          "pypss-u3-l31-c1-q5",
          "foundation",
          "Which word means an event happens later than another?",
          [
            ["a", "Before"],
            ["b", "After"],
            ["c", "First"],
            ["d", "Meanwhile"],
          ],
          "b",
          [
            [
              "definition",
              "After",
              "After means later in time than another event.",
            ],
          ],
          [["'After' marks an event as later than another.", 1, "B"]],
          "**(b)** After",
          ["Confusing before with after."],
        ),
        mcqQ(
          "pypss-u3-l31-c1-q6",
          "foundation",
          "A timeline shows events:",
          [
            ["a", "In random order"],
            ["b", "In time order, usually from past to present"],
            ["c", "Only today's events"],
            ["d", "As pictures with no order"],
          ],
          "b",
          [
            [
              "definition",
              "Timeline",
              "A timeline is a line or chart that shows events in time order.",
            ],
          ],
          [["Timelines arrange events along a line in order.", 1, "B"]],
          "**(b)** In time order, usually from past to present",
          ["Thinking timelines are unordered lists."],
        ),
        mcqQ(
          "pypss-u3-l31-c1-q7",
          "core",
          "Why do time words like 'first, then, finally' help?",
          [
            ["a", "They confuse people"],
            ["b", "They show the order events happen"],
            ["c", "They are just decoration"],
            ["d", "They hide the order"],
          ],
          "b",
          [
            [
              "principle",
              "Sequence",
              "Time words organise events so listeners know what comes first and last.",
            ],
          ],
          [["Sequence words make the order of events clear.", 1, "B"]],
          "**(b)** They show the order events happen",
          ["Thinking time words are unnecessary."],
        ),
        mcqQ(
          "pypss-u3-l31-c1-q8",
          "core",
          "In the sequence 'plant seeds, water them, harvest', which event comes first?",
          [
            ["a", "Harvest"],
            ["b", "Water them"],
            ["c", "Plant seeds"],
            ["d", "All at once"],
          ],
          "c",
          [
            [
              "principle",
              "Sequence",
              "Events must be arranged in the order they normally happen.",
            ],
          ],
          [["Planting must come before watering and harvesting.", 1, "B"]],
          "**(c)** Plant seeds",
          ["Putting harvest or watering first."],
        ),
        openQ(
          "pypss-u3-l31-c1-q9",
          "foundation",
          2,
          "Put these events in order and name the first: eat lunch, wake up, go to school.",
          [
            [
              "principle",
              "Sequence",
              "Events must be arranged in the order they normally happen.",
            ],
          ],
          [
            ["Wake up is the first event.", 1, "M"],
            [
              "Then the remaining events follow your usual daily routine.",
              1,
              "A",
            ],
          ],
          "Wake up first, then school and lunch in the order your day normally goes.",
          {
            commonErrors: [
              "Putting school before waking up.",
              "Not naming the first event.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l31-c1-q10",
          "core",
          3,
          "Explain why getting the order of events right matters.",
          [
            [
              "principle",
              "Chronology",
              "Correct order prevents confusion and shows cause and effect.",
            ],
            [
              "context",
              "Example",
              "Harvest cannot happen before planting; mixing order creates false stories.",
            ],
          ],
          [
            [
              "Wrong order creates confusion about what happened first.",
              1,
              "M",
            ],
            ["Correct order shows causes and effects clearly.", 1, "M"],
            [
              "Conclude that chronology helps us understand events and stories.",
              1,
              "A",
            ],
          ],
          "Correct order prevents confusion and reveals how earlier events cause later ones.",
          {
            commonErrors: [
              "Saying order does not matter.",
              "Giving no example of cause and effect.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l31-c1-q11",
          "core",
          3,
          "Describe a simple timeline for your morning routine.",
          [
            [
              "skill",
              "Timeline construction",
              "A timeline lists events in order along a line.",
            ],
            [
              "context",
              "Personal timeline",
              "Examples: wake, wash, breakfast, school.",
            ],
          ],
          [
            ["List at least two morning events in order.", 1, "M"],
            ["Use time words like first, then, after or finally.", 1, "M"],
            ["Explain that the order matches your real routine.", 1, "A"],
          ],
          "For example: first I wake up, then I wash, after that I eat breakfast, finally I go to school.",
          {
            commonErrors: [
              "Random order without sequence words.",
              "Too few events to show a timeline.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l31-c1-q12",
          "challenge",
          4,
          "The class is planning a bake sale: decide items, buy supplies, bake, sell, clean up. Answer the questions.",
          [
            [
              "context",
              "Project planning",
              "Projects need steps in the right order to succeed.",
            ],
            [
              "principle",
              "Sequence",
              "Some events must happen before others; order prevents problems.",
            ],
          ],
          [
            ["a", "Put the events in the correct order.", 1, "M"],
            ["a", "Decide items, buy supplies, bake, sell, clean up.", 1, "A"],
            ["b", "Explain why 'clean up' should come last.", 1, "M"],
            [
              "b",
              "Cleaning happens after selling so nothing is left behind.",
              1,
              "R",
            ],
          ],
          "(a) Decide, buy, bake, sell, clean up. (b) Cleaning comes after selling because the work is finished then.",
          {
            parts: [
              { label: "a", prompt: "Order the bake sale events.", marks: 2 },
              { label: "b", prompt: "Explain why clean up is last.", marks: 2 },
            ],
            commonErrors: [
              "Selling before baking.",
              "Cleaning before the sale ends.",
            ],
          },
        ),
        {
          id: "pypss-u3-l31-c1-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Answer the counting questions about time order.",
          parts: [
            {
              label: "a",
              prompt:
                "A day has morning, afternoon and evening. How many parts?",
              marks: 1,
            },
            {
              label: "b",
              prompt:
                "Events are numbered: wake (1), breakfast (2), school (3). What number is school?",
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
                name: "Sequence",
                statement:
                  "Sequence is the arrangement of events from first to last.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Count the parts of day: morning, afternoon, evening = 3.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "School is the third event, so its number is 3.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 3 (b) 3",
            commonErrors: [
              "Missing one part of day.",
              "Reading the event number incorrectly.",
            ],
          },
        },
        mcqQ(
          "pypss-u3-l31-c1-q14",
          "challenge",
          "Why might a timeline of inventions show change over time?",
          [
            ["a", "Inventions never change"],
            ["b", "It shows how each invention built on earlier ones"],
            ["c", "Timelines only show dates"],
            ["d", "Inventions appear randomly"],
          ],
          "b",
          [
            [
              "principle",
              "Timeline purpose",
              "Timelines show order and reveal how later events build on earlier ones.",
            ],
          ],
          [
            [
              "Seeing inventions in order shows progress and cause over time.",
              1,
              "B",
            ],
          ],
          "**(b)** It shows how each invention built on earlier ones",
          ["Thinking inventions appear without connection."],
        ),
        openQ(
          "pypss-u3-l31-c1-q15",
          "challenge",
          4,
          "Create a personal timeline of three events in your life and explain why their order matters.",
          [
            [
              "skill",
              "Timeline construction",
              "A timeline lists events in order along a line.",
            ],
            [
              "context",
              "Personal history",
              "Examples: first day of school, learning to read, moving house.",
            ],
          ],
          [
            ["a", "Name three real events in your life in order.", 1, "M"],
            [
              "a",
              "Examples: born, started school, learned to ride a bike.",
              1,
              "A",
            ],
            [
              "b",
              "Explain why the order matters for understanding your life.",
              1,
              "M",
            ],
            [
              "b",
              "Conclude that timelines show how events connect over time.",
              1,
              "A",
            ],
          ],
          "(a) Three ordered events. (b) Order shows how earlier events led to later ones.",
          {
            parts: [
              { label: "a", prompt: "Name three events in order.", marks: 2 },
              { label: "b", prompt: "Explain why order matters.", marks: 2 },
            ],
            commonErrors: [
              "Events out of order.",
              "Not explaining the connection between events.",
            ],
          },
        ),
        mcqQ(
          "pypss-u3-l31-c1-q16",
          "core",
          "Which is an example of chronology?",
          [
            ["a", "Events arranged in time order"],
            ["b", "Events in random order"],
            ["c", "Only future events"],
            ["d", "Pictures with no order"],
          ],
          "a",
          [
            [
              "definition",
              "Chronology",
              "Chronology is the order in which events happen.",
            ],
          ],
          [
            [
              "Chronology means putting events in the order they occurred.",
              1,
              "B",
            ],
          ],
          "**(a)** Events arranged in time order",
          ["Confusing chronology with random or unordered events."],
        ),
      ],
    },
    {
      id: "pypss-u3-time-language",
      title: "Time language and cycles",
      skill:
        "Use time vocabulary, distinguish past-present-future and recognise daily, seasonal and historical cycles.",
      lesson: {
        sections: [
          {
            heading: "Words for time",
            body: "We use **past, present and future** to talk about time. Words like yesterday, today, tomorrow, before, after, first and finally organise events. Calendars show days, months and years; clocks show hours and minutes.",
          },
          {
            heading: "Cycles repeat",
            body: "Some events repeat in cycles: day and night, seasons, school terms and birthdays. Historical time does not repeat exactly, but patterns may appear, such as harvest festivals each year or inventions building on earlier ideas.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypss-u3-l31-c2-q1",
          "foundation",
          "Which word refers to the time happening now?",
          [
            ["a", "Yesterday"],
            ["b", "Present"],
            ["c", "Tomorrow"],
            ["d", "Before"],
          ],
          "b",
          [
            [
              "definition",
              "Present",
              "The present is the time that is happening now.",
            ],
          ],
          [
            [
              "'Present' means now; yesterday is past and tomorrow is future.",
              1,
              "B",
            ],
          ],
          "**(b)** Present",
          ["Mixing past, present and future."],
        ),
        openQ(
          "pypss-u3-l31-c2-q2",
          "core",
          2,
          "Name two examples of repeating time cycles.",
          [
            [
              "definition",
              "Cycle",
              "A cycle is a pattern that repeats over time.",
            ],
          ],
          [
            [
              "Name a daily or seasonal cycle, such as day/night or seasons.",
              1,
              "M",
            ],
            ["Name another cycle, such as school terms or birthdays.", 1, "A"],
          ],
          "Examples: day/night, seasons, school terms, birthdays, weekly routines.",
          {
            commonErrors: [
              "Naming one-time events as cycles.",
              "Only giving one example.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l31-c2-q3",
          "challenge",
          3,
          "Explain how calendars and clocks help people organise time.",
          [
            [
              "principle",
              "Time tools",
              "Calendars mark longer cycles; clocks mark shorter units.",
            ],
            [
              "context",
              "Use",
              "People use them for school, work, celebrations and appointments.",
            ],
          ],
          [
            ["Calendars show days, months and years for planning.", 1, "M"],
            ["Clocks show hours and minutes for daily schedules.", 1, "M"],
            [
              "Conclude that both tools help communities coordinate activities.",
              1,
              "A",
            ],
          ],
          "Calendars organise long-term events; clocks organise daily time; together they help people coordinate.",
          {
            commonErrors: [
              "Confusing calendar and clock functions.",
              "Ignoring social coordination.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l31-c2-q4",
          "challenge",
          6,
          "Describe a day in the life of a community using time words.",
          [
            [
              "skill",
              "Time description",
              "Use past, present and future plus sequence words to describe routine.",
            ],
            [
              "context",
              "Community routine",
              "Examples: market opens, school starts, evening gathering.",
            ],
          ],
          [
            ["a", "Name two morning activities.", 1, "M"],
            [
              "a",
              "Examples: market opens, children go to school, workers commute.",
              1,
              "A",
            ],
            ["b", "Name two afternoon or evening activities.", 1, "M"],
            [
              "b",
              "Examples: classes end, shops close, families gather.",
              1,
              "R",
            ],
            [
              "c",
              "Explain how the order helps someone understand the community.",
              1,
              "M",
            ],
            [
              "c",
              "Sequence shows routines, rhythms and when places are busy.",
              1,
              "A",
            ],
          ],
          "(a) Market opens, school starts. (b) Classes end, families gather. (c) Order reveals routines and rhythms.",
          {
            parts: [
              { label: "a", prompt: "Name two morning activities.", marks: 2 },
              { label: "b", prompt: "Name two later activities.", marks: 2 },
              { label: "c", prompt: "Explain why order matters.", marks: 2 },
            ],
            commonErrors: [
              "Random list without sequence.",
              "Ignoring morning/evening contrast.",
            ],
          },
        ),
        mcqQ(
          "pypss-u3-l31-c2-q5",
          "foundation",
          "Which word means 'the time that already happened'?",
          [
            ["a", "Present"],
            ["b", "Past"],
            ["c", "Future"],
            ["d", "Tomorrow"],
          ],
          "b",
          [
            [
              "definition",
              "Past",
              "The past is the time that has already happened.",
            ],
          ],
          [
            [
              "'Past' means events that already occurred, like yesterday.",
              1,
              "B",
            ],
          ],
          "**(b)** Past",
          ["Mixing past, present and future."],
        ),
        mcqQ(
          "pypss-u3-l31-c2-q6",
          "foundation",
          "Which is an example of a repeating time cycle?",
          [
            ["a", "A one-time event"],
            ["b", "The seasons repeating each year"],
            ["c", "A broken toy"],
            ["d", "A single birthday"],
          ],
          "b",
          [
            [
              "definition",
              "Cycle",
              "A cycle is a pattern that repeats over time.",
            ],
          ],
          [["Seasons repeat each year, making them a cycle.", 1, "B"]],
          "**(b)** The seasons repeating each year",
          ["Confusing one-time events with repeating cycles."],
        ),
        mcqQ(
          "pypss-u3-l31-c2-q7",
          "core",
          "What does a calendar help people do?",
          [
            ["a", "Show only hours"],
            ["b", "Plan days, months and years"],
            ["c", "Measure distance"],
            ["d", "Tell stories"],
          ],
          "b",
          [
            [
              "definition",
              "Calendar",
              "A calendar shows days, months and years for planning.",
            ],
          ],
          [
            [
              "Calendars organise longer time so people can plan events.",
              1,
              "B",
            ],
          ],
          "**(b)** Plan days, months and years",
          ["Confusing calendars with clocks."],
        ),
        mcqQ(
          "pypss-u3-l31-c2-q8",
          "core",
          "What does a clock help people do?",
          [
            ["a", "Plan years ahead"],
            ["b", "Organise hours and minutes of the day"],
            ["c", "Count days"],
            ["d", "Show the seasons"],
          ],
          "b",
          [
            [
              "definition",
              "Clock",
              "A clock shows hours and minutes for daily schedules.",
            ],
          ],
          [["Clocks organise the shorter units of time in a day.", 1, "B"]],
          "**(b)** Organise hours and minutes of the day",
          ["Confusing clocks with calendars."],
        ),
        openQ(
          "pypss-u3-l31-c2-q9",
          "foundation",
          2,
          "Name two time cycles that repeat.",
          [
            [
              "definition",
              "Cycle",
              "A cycle is a pattern that repeats over time.",
            ],
          ],
          [
            [
              "Name a daily or seasonal cycle, such as day/night or seasons.",
              1,
              "M",
            ],
            ["Name another cycle, such as school terms or birthdays.", 1, "A"],
          ],
          "Examples: day/night, seasons, school terms, birthdays, weekly routines.",
          {
            commonErrors: [
              "Naming one-time events as cycles.",
              "Giving only one example.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l31-c2-q10",
          "core",
          3,
          "Explain the difference between past, present and future with examples.",
          [
            [
              "definition",
              "Time words",
              "Past, present and future describe different times relative to now.",
            ],
          ],
          [
            ["Past is what already happened, like yesterday.", 1, "M"],
            [
              "Present is now; future is what will happen, like tomorrow.",
              1,
              "M",
            ],
            [
              "Conclude that time words help us talk clearly about when things happen.",
              1,
              "A",
            ],
          ],
          "Past is before now, present is now, and future is after now; examples include yesterday, today, tomorrow.",
          {
            commonErrors: ["Mixing up the three times.", "Giving no examples."],
          },
        ),
        openQ(
          "pypss-u3-l31-c2-q11",
          "core",
          3,
          "Describe how you would use a calendar to plan a class celebration.",
          [
            [
              "skill",
              "Planning with time",
              "Calendars show days and dates so events can be planned.",
            ],
            [
              "context",
              "Class celebration",
              "Examples: checking dates, choosing a free day, reminding students.",
            ],
          ],
          [
            ["Check the calendar for a suitable date.", 1, "M"],
            ["Plan backwards from the date for preparations.", 1, "M"],
            ["Explain that the calendar keeps everyone informed.", 1, "A"],
          ],
          "I would find a free date on the calendar, plan preparations before it, and remind everyone.",
          {
            commonErrors: [
              "Ignoring dates or clashes.",
              "Not explaining how the calendar helps.",
            ],
          },
        ),
        openQ(
          "pypss-u3-l31-c2-q12",
          "challenge",
          4,
          "A community has a weekly market and a yearly festival. Answer the questions.",
          [
            [
              "context",
              "Community cycles",
              "Communities repeat activities on different time cycles.",
            ],
            [
              "principle",
              "Cycles",
              "Cycles repeat over time; different events may cycle differently.",
            ],
          ],
          [
            ["a", "Name the repeating cycle for the market.", 1, "M"],
            ["a", "The market repeats weekly.", 1, "A"],
            [
              "b",
              "Name the cycle for the festival and explain the difference.",
              1,
              "M",
            ],
            [
              "b",
              "The festival repeats yearly, which is a longer cycle than weekly.",
              1,
              "R",
            ],
          ],
          "(a) Weekly. (b) Yearly; it repeats less often than the weekly market.",
          {
            parts: [
              { label: "a", prompt: "Name the market's cycle.", marks: 2 },
              {
                label: "b",
                prompt: "Name the festival's cycle and compare.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Giving both the same cycle.",
              "Not explaining the difference in frequency.",
            ],
          },
        ),
        {
          id: "pypss-u3-l31-c2-q13",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Answer the counting questions about time.",
          parts: [
            { label: "a", prompt: "How many months are in a year?", marks: 1 },
            { label: "b", prompt: "How many hours are in a day?", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 12 },
              { label: "b", answer: 24 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Time units",
                statement:
                  "Calendars mark days, months and years; clocks mark hours and minutes.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "A year has 12 months.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "A day has 24 hours.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 12 (b) 24",
            commonErrors: [
              "Confusing months with days.",
              "Mixing up hours and minutes.",
            ],
          },
        },
        mcqQ(
          "pypss-u3-l31-c2-q14",
          "challenge",
          "Why do patterns appear in history even though history does not repeat exactly?",
          [
            ["a", "History repeats exactly"],
            ["b", "Similar human needs and inventions build on earlier ideas"],
            ["c", "Patterns are random"],
            ["d", "No patterns exist"],
          ],
          "b",
          [
            [
              "principle",
              "Historical patterns",
              "Though events differ, similar needs create recurring patterns over time.",
            ],
          ],
          [
            [
              "Human needs like food and transport recur, creating patterns without exact repetition.",
              1,
              "B",
            ],
          ],
          "**(b)** Similar human needs and inventions build on earlier ideas",
          ["Thinking history has no patterns at all."],
        ),
        openQ(
          "pypss-u3-l31-c2-q15",
          "challenge",
          4,
          "Describe a typical school day using time words (morning, afternoon, evening). Explain why the order helps.",
          [
            [
              "skill",
              "Time description",
              "Use sequence words to describe routines clearly.",
            ],
            [
              "context",
              "School routine",
              "Examples: arrive, lessons, lunch, home.",
            ],
          ],
          [
            ["a", "Describe two morning activities.", 1, "M"],
            [
              "a",
              "Examples: arrive at school, first lesson, registration.",
              1,
              "A",
            ],
            ["b", "Describe two afternoon or evening activities.", 1, "M"],
            [
              "b",
              "Examples: lunch, last lesson, going home, homework.",
              1,
              "R",
            ],
          ],
          "(a) Arrive, first lesson. (b) Lunch, last lesson. Order shows the day's rhythm.",
          {
            parts: [
              {
                label: "a",
                prompt: "Describe two morning activities.",
                marks: 2,
              },
              {
                label: "b",
                prompt: "Describe two later activities.",
                marks: 2,
              },
            ],
            commonErrors: [
              "Random list without time words.",
              "Ignoring morning/evening contrast.",
            ],
          },
        ),
        mcqQ(
          "pypss-u3-l31-c2-q16",
          "core",
          "Which tool best shows hours and minutes?",
          [
            ["a", "Calendar"],
            ["b", "Clock"],
            ["c", "Map"],
            ["d", "Timeline only"],
          ],
          "b",
          [
            [
              "definition",
              "Clock",
              "A clock shows hours and minutes for daily schedules.",
            ],
          ],
          [["Clocks measure the shorter units of time within a day.", 1, "B"]],
          "**(b)** Clock",
          ["Confusing clocks with calendars."],
        ),
      ],
    },
  ],
};

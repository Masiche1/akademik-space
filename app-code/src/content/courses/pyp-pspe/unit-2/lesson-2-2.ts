import type { Lesson } from "../../../types.ts";
import { mcqQ, ms, openQ } from "../helpers.ts";

export const lesson22: Lesson = {
  id: "pyppe-u2-lesson-2-2",
  code: "2-2",
  title: "Physical Activity and Games",
  goal: "I CAN explain the benefits of physical activity and participate fairly in games and movement challenges.",
  standards: [
    "PYP PSPE: Movement",
    "PYP PSPE: Wellness",
    "PYP transdisciplinary theme: How We Organize Ourselves",
  ],
  vocabulary: [
    {
      term: "Physical activity",
      definition:
        "Movement that uses energy, such as running, dancing or playing sports.",
    },
    {
      term: "Fitness",
      definition:
        "The ability of the body to perform activities with energy and control.",
    },
    {
      term: "Game",
      definition: "An activity with rules, goals and often teams or opponents.",
    },
    {
      term: "Fair play",
      definition: "Following rules and respecting opponents and teammates.",
    },
    {
      term: "Strategy",
      definition: "A plan for how to win or achieve a goal in a game.",
    },
    {
      term: "Teamwork",
      definition: "Working with others toward a shared goal.",
    },
  ],
  concepts: [
    {
      id: "pyppe-u2-activity-benefits",
      title: "Benefits of movement",
      skill:
        "Explain how physical activity supports health, mood and learning.",
      lesson: {
        sections: [
          {
            heading: "Move to thrive",
            body: "Physical activity strengthens muscles and bones, improves heart health and supports healthy weight. It also boosts mood, reduces stress and improves concentration. Active play is not just exercise; it is learning through movement.",
          },
          {
            heading: "Movement for all",
            body: "Everyone can be active in different ways: walking, dancing, swimming, cycling or playing games. The goal is regular movement that feels enjoyable and safe, not competition alone. Rest and recovery are also part of an active lifestyle.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pyppe-u2-l22-c1-q1",
          "foundation",
          "Which is a benefit of physical activity?",
          [
            ["a", "It only makes you tired"],
            ["b", "It improves mood and concentration"],
            ["c", "It replaces all learning"],
            ["d", "It is only for athletes"],
          ],
          "b",
          [
            [
              "principle",
              "Activity benefits",
              "Movement supports physical health, mood and focus.",
            ],
          ],
          [
            [
              "Activity improves mood and concentration as well as physical health.",
              1,
              "B",
            ],
          ],
          "**(b)** It improves mood and concentration",
          ["Thinking activity is only physical or only for athletes."],
        ),
        openQ(
          "pyppe-u2-l22-c1-q2",
          "core",
          2,
          "Name two physical activities and one benefit of each.",
          [
            [
              "definition",
              "Physical activity",
              "Activities use energy and can support health and mood.",
            ],
          ],
          [
            ["Name one activity such as running or dancing.", 1, "M"],
            [
              "Explain a benefit such as stronger heart or better mood.",
              1,
              "A",
            ],
          ],
          "Example: running strengthens heart; dancing improves coordination and mood.",
          {
            commonErrors: [
              "Activities without benefits.",
              "Only one activity.",
            ],
          },
        ),
        openQ(
          "pyppe-u2-l22-c1-q3",
          "challenge",
          3,
          "Explain why rest is part of an active lifestyle.",
          [
            [
              "principle",
              "Recovery",
              "Rest allows muscles, brain and emotions to recover and grow stronger.",
            ],
          ],
          [
            [
              "Exercise creates stress on the body that needs recovery.",
              1,
              "M",
            ],
            ["Sleep and quiet time support learning and mood.", 1, "M"],
            [
              "Conclude that balance of activity and rest is healthiest.",
              1,
              "A",
            ],
          ],
          "Rest allows the body and brain to recover, making activity sustainable and beneficial.",
          {
            commonErrors: [
              "Thinking more activity is always better.",
              "Ignoring recovery needs.",
            ],
          },
        ),
        openQ(
          "pyppe-u2-l22-c1-q4",
          "challenge",
          6,
          "Plan an active play session for a class.",
          [
            [
              "skill",
              "Activity planning",
              "A good session balances fun, safety, inclusion and variety.",
            ],
            [
              "context",
              "Class play",
              "The session should suit different abilities and space.",
            ],
          ],
          [
            ["a", "Choose two activities.", 1, "M"],
            ["a", "Examples: tag, relay, dance, obstacle course.", 1, "A"],
            ["b", "Explain how each activity benefits students.", 1, "M"],
            ["b", "Tag improves speed; relay builds teamwork.", 1, "R"],
            ["c", "Suggest one safety or inclusion adjustment.", 1, "M"],
            [
              "c",
              "Example: allow walking in tag or pair students for support.",
              1,
              "A",
            ],
          ],
          "(a) Tag/relay. (b) Speed/teamwork. (c) Walking option or pairing.",
          {
            parts: [
              { label: "a", prompt: "Choose two activities.", marks: 2 },
              { label: "b", prompt: "Explain benefits.", marks: 2 },
              { label: "c", prompt: "Suggest adjustment.", marks: 2 },
            ],
            commonErrors: [
              "Only competitive activities.",
              "No safety/inclusion consideration.",
            ],
          },
        ),
        mcqQ(
          "pyppe-u2-l22-c1-q5",
          "foundation",
          "Physical activity helps mood by...",
          [
            ["a", "Releasing energy and reducing stress"],
            ["b", "Making you angry"],
            ["c", "Replacing sleep"],
            ["d", "Removing all problems"],
          ],
          "a",
          [
            [
              "principle",
              "Activity and mood",
              "Movement boosts mood and reduces stress.",
            ],
          ],
          [["Activity releases energy and lowers stress hormones.", 1, "B"]],
          "**(a)** Releasing energy and reducing stress",
          ["Thinking activity harms mood."],
        ),
        mcqQ(
          "pyppe-u2-l22-c1-q6",
          "core",
          "How does physical activity support learning?",
          [
            ["a", "It improves concentration and energy for thinking"],
            ["b", "It replaces studying"],
            ["c", "It makes thinking unnecessary"],
            ["d", "It only helps in PE"],
          ],
          "a",
          [
            [
              "principle",
              "Activity and learning",
              "Movement improves focus and cognitive function.",
            ],
          ],
          [["Active bodies support alert, focused minds.", 1, "B"]],
          "**(a)** It improves concentration and energy for thinking",
          ["Thinking activity and learning are separate."],
        ),
        mcqQ(
          "pyppe-u2-l22-c1-q7",
          "foundation",
          "Which is an example of physical activity?",
          [
            ["a", "Dancing, swimming or playing tag"],
            ["b", "Sitting still all day"],
            ["c", "Watching screens"],
            ["d", "Sleeping"],
          ],
          "a",
          [
            [
              "definition",
              "Physical activity",
              "Activity is movement that uses energy.",
            ],
          ],
          [
            [
              "Dancing, swimming and tag all use energy through movement.",
              1,
              "B",
            ],
          ],
          "**(a)** Dancing, swimming or playing tag",
          ["Confusing inactivity with activity."],
        ),
        mcqQ(
          "pyppe-u2-l22-c1-q8",
          "core",
          "Why is rest part of an active lifestyle?",
          [
            ["a", "The body and brain need recovery to grow stronger"],
            ["b", "Rest replaces all activity"],
            ["c", "Rest is only for lazy people"],
            ["d", "Activity never needs recovery"],
          ],
          "a",
          [
            [
              "principle",
              "Recovery",
              "Rest allows muscles, brain and emotions to recover.",
            ],
          ],
          [["Recovery makes activity sustainable and beneficial.", 1, "B"]],
          "**(a)** The body and brain need recovery to grow stronger",
          ["Thinking more activity is always better."],
        ),
        mcqQ(
          "pyppe-u2-l22-c1-q9",
          "challenge",
          "Why is enjoyable activity better than forced exercise?",
          [
            ["a", "People are more likely to keep doing activities they enjoy"],
            ["b", "Enjoyable activities have no benefit"],
            ["c", "Forced exercise is always better"],
            ["d", "Enjoyment means no effort"],
          ],
          "a",
          [
            [
              "principle",
              "Sustainable activity",
              "Enjoyable movement is more likely to become regular.",
            ],
          ],
          [
            [
              "Enjoyment supports consistency, which builds health benefits.",
              1,
              "B",
            ],
          ],
          "**(a)** People are more likely to keep doing activities they enjoy",
          ["Thinking enjoyment removes value."],
        ),
        mcqQ(
          "pyppe-u2-l22-c1-q10",
          "core",
          "Which is a safe way to be active?",
          [
            [
              "a",
              "Choose activities that feel safe and tell an adult if something hurts",
            ],
            ["b", "Push through serious pain"],
            ["c", "Play in unsafe areas"],
            ["d", "Ignore all rules"],
          ],
          "a",
          [
            [
              "principle",
              "Safe activity",
              "Safe movement respects limits and adult guidance.",
            ],
          ],
          [
            [
              "Safety means choosing wisely and reporting pain or hazards.",
              1,
              "B",
            ],
          ],
          "**(a)** Choose activities that feel safe and tell an adult if something hurts",
          ["Choosing risky or painful activity."],
        ),
        openQ(
          "pyppe-u2-l22-c1-q11",
          "core",
          2,
          "Name two physical activities and one benefit of each for mood or health.",
          [
            [
              "definition",
              "Physical activity",
              "Activities use energy and support body and mind.",
            ],
          ],
          [
            ["Name one activity such as cycling or dancing.", 1, "M"],
            ["Give a benefit such as stronger heart or better mood.", 1, "A"],
          ],
          "Example: cycling strengthens the heart; dancing lifts mood.",
          {
            commonErrors: [
              "Activities without benefits.",
              "Only one activity.",
            ],
          },
        ),
        openQ(
          "pyppe-u2-l22-c1-q12",
          "core",
          3,
          "Explain why regular movement is better than one big burst of activity.",
          [
            [
              "principle",
              "Regular activity",
              "Frequent moderate movement supports health more sustainably.",
            ],
          ],
          [
            ["Regular activity spreads benefits across days.", 1, "M"],
            ["One burst cannot replace ongoing movement needs.", 1, "M"],
            ["Conclude that consistency supports lasting health.", 1, "A"],
          ],
          "Regular movement gives steady benefits; one burst cannot replace daily activity.",
          {
            commonErrors: [
              "Thinking occasional intense activity is enough.",
              "Ignoring consistency.",
            ],
          },
        ),
        openQ(
          "pyppe-u2-l22-c1-q13",
          "challenge",
          4,
          "A student feels too tired to move after school, but knows activity helps mood.",
          [
            [
              "context",
              "Tiredness versus activity",
              "Low energy can be helped by gentle movement and rest balance.",
            ],
            [
              "principle",
              "Activity and energy",
              "Gentle movement can boost energy and mood.",
            ],
          ],
          [
            ["a", "Name two gentle ways to add movement.", 1, "M"],
            [
              "a",
              "Examples: short walk, stretching, dancing to music.",
              1,
              "A",
            ],
            ["b", "Explain why gentle movement might help.", 1, "M"],
            [
              "b",
              "It can increase energy and mood without exhausting.",
              1,
              "R",
            ],
          ],
          "(a) Walk/stretch. (b) Boosts energy and mood gently.",
          {
            parts: [
              { label: "a", prompt: "Name two gentle activities.", marks: 2 },
              { label: "b", prompt: "Explain benefit.", marks: 2 },
            ],
            commonErrors: [
              "Only intense exercise suggested.",
              "No link to tiredness.",
            ],
          },
        ),
        openQ(
          "pyppe-u2-l22-c1-q14",
          "challenge",
          6,
          "Plan a 'Move and Learn' break for the classroom.",
          [
            [
              "skill",
              "Activity planning",
              "Short movement breaks support focus and health.",
            ],
            [
              "context",
              "Classroom break",
              "The break should be short, safe and inclusive.",
            ],
          ],
          [
            ["a", "Choose one movement activity.", 1, "M"],
            [
              "a",
              "Example: stretching, marching in place, action game.",
              1,
              "A",
            ],
            ["b", "Explain how it helps learning.", 1, "M"],
            [
              "b",
              "Movement increases blood flow and resets attention.",
              1,
              "R",
            ],
            ["c", "Suggest one way to include all students.", 1, "M"],
            ["c", "Example: offer seated or low-impact versions.", 1, "A"],
          ],
          "(a) Stretching/action game. (b) Blood flow/resets attention. (c) Seated options.",
          {
            parts: [
              { label: "a", prompt: "Choose one activity.", marks: 2 },
              { label: "b", prompt: "Explain learning benefit.", marks: 2 },
              { label: "c", prompt: "Suggest inclusion.", marks: 2 },
            ],
            commonErrors: ["Activity too long or unsafe.", "No learning link."],
          },
        ),
        {
          id: "pyppe-u2-l22-c1-q15",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A student aims for 60 minutes of activity daily. On Monday they do 20 minutes and on Tuesday 30 minutes. (a) How many minutes of activity did they do on Tuesday? (b) How many more minutes are needed on Monday to reach 60?",
          parts: [
            { label: "a", prompt: "Tuesday activity minutes.", marks: 1 },
            { label: "b", prompt: "Minutes short on Monday.", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 30, unit: "minutes" },
              { label: "b", answer: 40, unit: "minutes" },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Reading and subtracting",
                "Read Tuesday's amount; subtract Monday's from the goal.",
              ],
            ],
            [
              ["a", "Tuesday activity was 30 minutes.", 1, "M"],
              [
                "b",
                "60 goal minus 20 done gives 40 more minutes needed on Monday.",
                1,
                "M",
              ],
            ],
            "(a) 30 minutes; (b) 40 minutes",
            ["Using the wrong day's amount for part b."],
          ),
        },
        {
          id: "pyppe-u2-l22-c1-q16",
          difficulty: "core",
          totalMarks: 2,
          stem: "A class does 3 activity breaks: warm-up 5 minutes, main game 15 minutes and cool-down 5 minutes. (a) How many minutes is the whole session? (b) How many minutes is the main game alone?",
          parts: [
            { label: "a", prompt: "Total session minutes.", marks: 1 },
            { label: "b", prompt: "Main game minutes.", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 25, unit: "minutes" },
              { label: "b", answer: 15, unit: "minutes" },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Adding parts",
                "Add all three parts for the total; the main game is given directly.",
              ],
            ],
            [
              ["a", "5 plus 15 plus 5 minutes gives 25 minutes total.", 1, "M"],
              ["b", "The main game is 15 minutes.", 1, "M"],
            ],
            "(a) 25 minutes; (b) 15 minutes",
            ["Forgetting one part of the session."],
          ),
        },
      ],
    },
    {
      id: "pyppe-u2-games",
      title: "Games, rules and teamwork",
      skill:
        "Understand rules, fair play and teamwork in games and movement challenges.",
      lesson: {
        sections: [
          {
            heading: "Rules make games fair",
            body: "Games need rules so everyone knows what is allowed and what counts as winning. Rules protect safety, fairness and fun. Modifying rules can make games more inclusive for different ages and abilities.",
          },
          {
            heading: "Teamwork wins together",
            body: "In team games, players must communicate, share roles and support each other. **Fair play** means following rules, respecting opponents and accepting results gracefully. Winning is important, but respect matters more.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pyppe-u2-l22-c2-q1",
          "foundation",
          "Why do games need rules?",
          [
            ["a", "To make winning easier"],
            ["b", "To keep play fair and safe"],
            ["c", "To confuse players"],
            ["d", "To stop everyone from playing"],
          ],
          "b",
          [
            [
              "definition",
              "Game rules",
              "Rules make expectations clear and protect fairness and safety.",
            ],
          ],
          [["Rules clarify expectations and keep play fair and safe.", 1, "B"]],
          "**(b)** To keep play fair and safe",
          ["Thinking rules are only for competition."],
        ),
        openQ(
          "pyppe-u2-l22-c2-q2",
          "core",
          2,
          "Name two examples of fair play in a game.",
          [
            [
              "principle",
              "Fair play",
              "Fair play includes following rules and respecting opponents.",
            ],
          ],
          [
            ["Follow the rules even when no one is watching.", 1, "M"],
            ["Respect opponents and accept the result.", 1, "A"],
          ],
          "Examples: follow rules, no cheating, respect opponents, accept losing.",
          {
            commonErrors: [
              "Only naming winning.",
              "Ignoring respect for opponents.",
            ],
          },
        ),
        openQ(
          "pyppe-u2-l22-c2-q3",
          "challenge",
          3,
          "Explain how teamwork improves game performance.",
          [
            [
              "principle",
              "Teamwork",
              "Cooperation coordinates effort toward shared goals.",
            ],
          ],
          [
            [
              "Communication helps players know positions and intentions.",
              1,
              "M",
            ],
            [
              "Shared roles and support reduce mistakes and boost confidence.",
              1,
              "M",
            ],
            [
              "Conclude that teamwork often outperforms individual effort.",
              1,
              "A",
            ],
          ],
          "Teamwork improves coordination, support and strategy, leading to better group performance.",
          {
            commonErrors: [
              "Thinking individual skill is enough.",
              "Ignoring communication.",
            ],
          },
        ),
        openQ(
          "pyppe-u2-l22-c2-q4",
          "challenge",
          6,
          "A game becomes too hard for younger students.",
          [
            [
              "context",
              "Inclusive games",
              "Rules can be modified to include different abilities.",
            ],
          ],
          [
            ["a", "Name two ways to modify the game.", 1, "M"],
            [
              "a",
              "Examples: allow walking, change ball size, add extra players.",
              1,
              "A",
            ],
            ["b", "Explain why modification helps inclusion.", 1, "M"],
            [
              "b",
              "It lets more students participate safely and enjoyably.",
              1,
              "R",
            ],
            ["c", "Suggest one way to keep the game challenging.", 1, "M"],
            [
              "c",
              "Example: rotate roles or add a time challenge for older students.",
              1,
              "A",
            ],
          ],
          "(a) Walking, bigger ball. (b) More inclusion. (c) Rotate roles/time challenge.",
          {
            parts: [
              { label: "a", prompt: "Name two modifications.", marks: 2 },
              { label: "b", prompt: "Explain inclusion.", marks: 2 },
              { label: "c", prompt: "Suggest challenge.", marks: 2 },
            ],
            commonErrors: [
              "Removing game entirely.",
              "No balance of challenge and inclusion.",
            ],
          },
        ),
        mcqQ(
          "pyppe-u2-l22-c2-q5",
          "foundation",
          "Fair play means...",
          [
            ["a", "Following rules and respecting opponents"],
            ["b", "Winning at all costs"],
            ["c", "Cheating when no one watches"],
            ["d", "Only caring about yourself"],
          ],
          "a",
          [
            [
              "definition",
              "Fair play",
              "Fair play includes following rules and respecting opponents.",
            ],
          ],
          [["Fair play balances competition with respect and rules.", 1, "B"]],
          "**(a)** Following rules and respecting opponents",
          ["Confusing fair play with winning."],
        ),
        mcqQ(
          "pyppe-u2-l22-c2-q6",
          "core",
          "Why is communication important in team games?",
          [
            ["a", "Players can share positions and support each other"],
            ["b", "It lets one player shout orders"],
            ["c", "It replaces strategy"],
            ["d", "It is only for the captain"],
          ],
          "a",
          [
            [
              "principle",
              "Teamwork",
              "Communication coordinates effort toward shared goals.",
            ],
          ],
          [
            [
              "Sharing information helps the team coordinate and support.",
              1,
              "B",
            ],
          ],
          "**(a)** Players can share positions and support each other",
          ["Thinking communication is only for leaders."],
        ),
        mcqQ(
          "pyppe-u2-l22-c2-q7",
          "foundation",
          "Modifying game rules can make a game...",
          [
            ["a", "More inclusive for different abilities"],
            ["b", "Always harder"],
            ["c", "Less fun for everyone"],
            ["d", "Only for experts"],
          ],
          "a",
          [
            [
              "principle",
              "Inclusive rules",
              "Modifying rules allows more students to participate safely.",
            ],
          ],
          [
            [
              "Adapted rules let more players join in safely and enjoyably.",
              1,
              "B",
            ],
          ],
          "**(a)** More inclusive for different abilities",
          ["Thinking modification only removes challenge."],
        ),
        mcqQ(
          "pyppe-u2-l22-c2-q8",
          "core",
          "What is a good response after losing a game?",
          [
            ["a", "Thank opponents and accept the result gracefully"],
            ["b", "Blame the referee"],
            ["c", "Throw the ball away"],
            ["d", "Refuse to play ever again"],
          ],
          "a",
          [
            [
              "principle",
              "Graceful acceptance",
              "Accepting results with respect shows maturity.",
            ],
          ],
          [["Graceful responses preserve respect and future play.", 1, "B"]],
          "**(a)** Thank opponents and accept the result gracefully",
          ["Choosing disrespectful or avoidant responses."],
        ),
        mcqQ(
          "pyppe-u2-l22-c2-q9",
          "challenge",
          "Why might teamwork outperform individual skill in a game?",
          [
            ["a", "Coordinated effort reduces mistakes and covers more ground"],
            ["b", "Teams never make mistakes"],
            ["c", "Individual skill is useless"],
            ["d", "Teamwork means fewer players"],
          ],
          "a",
          [
            [
              "principle",
              "Teamwork advantage",
              "Shared roles and communication improve group performance.",
            ],
          ],
          [["Coordination and support often beat isolated effort.", 1, "B"]],
          "**(a)** Coordinated effort reduces mistakes and covers more ground",
          ["Underestimating teamwork's value."],
        ),
        mcqQ(
          "pyppe-u2-l22-c2-q10",
          "core",
          "Which is an example of a safety rule in a game?",
          [
            ["a", "No pushing or dangerous tackles"],
            ["b", "Play as rough as possible"],
            ["c", "Ignore boundaries"],
            ["d", "Run anywhere"],
          ],
          "a",
          [
            [
              "definition",
              "Game safety",
              "Safety rules protect players from harm.",
            ],
          ],
          [["Rules against rough contact protect players' safety.", 1, "B"]],
          "**(a)** No pushing or dangerous tackles",
          ["Confusing safety rules with restrictions on fun."],
        ),
        mcqQ(
          "pyppe-u2-l22-c2-q11",
          "foundation",
          "A game needs...",
          [
            ["a", "Rules, a goal and players"],
            ["b", "No rules at all"],
            ["c", "Only one player"],
            ["d", "No goal"],
          ],
          "a",
          [
            [
              "definition",
              "Game",
              "A game has rules, goals and often teams or opponents.",
            ],
          ],
          [["Games combine rules, goals and players.", 1, "B"]],
          "**(a)** Rules, a goal and players",
          ["Missing essential game elements."],
        ),
        openQ(
          "pyppe-u2-l22-c2-q12",
          "core",
          2,
          "Name two examples of teamwork in a game and explain how each helps.",
          [
            [
              "principle",
              "Teamwork",
              "Cooperation coordinates effort toward shared goals.",
            ],
          ],
          [
            [
              "Name one teamwork action such as passing or encouraging.",
              1,
              "M",
            ],
            ["Explain how it helps the team win or stay safe.", 1, "A"],
          ],
          "Example: passing shares the ball; encouraging keeps morale high.",
          { commonErrors: ["Actions without teamwork.", "No team benefit."] },
        ),
        openQ(
          "pyppe-u2-l22-c2-q13",
          "core",
          3,
          "Explain why accepting the result matters in fair play.",
          [
            [
              "principle",
              "Fair play",
              "Accepting results respects opponents and the game itself.",
            ],
          ],
          [
            ["Results are part of honest play.", 1, "M"],
            ["Accepting them shows respect and maturity.", 1, "M"],
            ["Conclude that grace keeps games enjoyable for all.", 1, "A"],
          ],
          "Accepting results respects everyone and keeps games fun and fair.",
          {
            commonErrors: [
              "Arguing every result.",
              "Blaming others for losing.",
            ],
          },
        ),
        openQ(
          "pyppe-u2-l22-c2-q14",
          "challenge",
          4,
          "In a relay race, one team keeps dropping the baton.",
          [
            [
              "context",
              "Team game problem",
              "Repeated mistakes suggest a teamwork or practice issue.",
            ],
            [
              "principle",
              "Teamwork and practice",
              "Practising roles and communication reduces errors.",
            ],
          ],
          [
            ["a", "Name two possible causes of the drops.", 1, "M"],
            [
              "a",
              "Examples: not enough practice, unclear passing zone, poor timing.",
              1,
              "A",
            ],
            ["b", "Suggest one teamwork fix.", 1, "M"],
            ["b", "Example: practise the handoff or agree on signals.", 1, "R"],
          ],
          "(a) Practice/timing issues. (b) Practise handoffs or agree signals.",
          {
            parts: [
              { label: "a", prompt: "Name two causes.", marks: 2 },
              { label: "b", prompt: "Suggest one fix.", marks: 2 },
            ],
            commonErrors: ["Blaming only one player.", "No concrete fix."],
          },
        ),
        openQ(
          "pyppe-u2-l22-c2-q15",
          "challenge",
          6,
          "Design rules for a new class game.",
          [
            ["skill", "Game design", "Good rules are clear, fair and safe."],
            [
              "context",
              "New class game",
              "The game should include all students and a clear goal.",
            ],
          ],
          [
            ["a", "Name two rules for the game.", 1, "M"],
            [
              "a",
              "Examples: no pushing, take turns, stay in the area.",
              1,
              "A",
            ],
            ["b", "Explain why each rule is needed.", 1, "M"],
            ["b", "Rules keep play safe and fair for everyone.", 1, "R"],
            [
              "c",
              "Suggest one way to modify the game for younger players.",
              1,
              "M",
            ],
            ["c", "Example: slower ball or bigger target area.", 1, "A"],
          ],
          "(a) Two rules. (b) Keep play safe/fair. (c) Slower ball/bigger area.",
          {
            parts: [
              { label: "a", prompt: "Name two rules.", marks: 2 },
              { label: "b", prompt: "Explain rule purposes.", marks: 2 },
              { label: "c", prompt: "Suggest modification.", marks: 2 },
            ],
            commonErrors: ["Vague rules.", "No safety or inclusion."],
          },
        ),
        {
          id: "pyppe-u2-l22-c2-q16",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A game has 4 players on each team. Team A scores 3 points and Team B scores 5 points. (a) How many players are on both teams together? (b) How many more points did Team B score than Team A?",
          parts: [
            { label: "a", prompt: "Total players on both teams.", marks: 1 },
            { label: "b", prompt: "Point difference between teams.", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 8 },
              { label: "b", answer: 2 },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Adding and subtracting",
                "Add players; subtract scores for the difference.",
              ],
            ],
            [
              [
                "a",
                "4 players per team across 2 teams gives 8 players.",
                1,
                "M",
              ],
              [
                "b",
                "5 points minus 3 points gives a difference of 2 points.",
                1,
                "M",
              ],
            ],
            "(a) 8 players; (b) 2 points",
            ["Counting only one team or subtracting the wrong way."],
          ),
        },
      ],
    },
  ],
};

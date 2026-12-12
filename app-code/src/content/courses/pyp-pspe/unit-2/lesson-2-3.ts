import type { Lesson } from "../../../types.ts";
import { mcqQ, ms, openQ } from "../helpers.ts";

export const lesson23: Lesson = {
  id: "pyppe-u2-lesson-2-3",
  code: "2-3",
  title: "Safety and Risk Awareness",
  goal: "I CAN recognise risks, use safety equipment and choose safe, responsible ways to explore and play.",
  standards: [
    "PYP PSPE: Wellness",
    "PYP PSPE: Movement",
    "PYP transdisciplinary theme: How We Organize Ourselves",
  ],
  vocabulary: [
    {
      term: "Risk",
      definition: "Something that could cause harm if not managed carefully.",
    },
    { term: "Safety", definition: "Actions and equipment that prevent harm." },
    {
      term: "Hazard",
      definition: "A source of danger, such as a wet floor or sharp object.",
    },
    {
      term: "Protective equipment",
      definition: "Gear that reduces injury, such as helmets or knee pads.",
    },
    {
      term: "Consent",
      definition: "Agreement from someone before an activity or contact.",
    },
    {
      term: "Emergency",
      definition:
        "A situation needing immediate help, such as injury or danger.",
    },
  ],
  concepts: [
    {
      id: "pyppe-u2-risk-safety",
      title: "Risks and safety",
      skill:
        "Identify hazards, assess risk and use safety equipment and rules to prevent harm.",
      lesson: {
        sections: [
          {
            heading: "Spot the hazard",
            body: "A **hazard** is something that could cause harm, such as a wet floor, sharp tool or uneven ground. **Risk** is the chance of harm happening. Safe people notice hazards, assess risk and take precautions before acting.",
          },
          {
            heading: "Safety equipment protects",
            body: "Helmets, knee pads, goggles and seatbelts reduce injury. Safety rules are not just restrictions; they help everyone enjoy activities. Checking equipment and following instructions prevents most accidents.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pyppe-u2-l23-c1-q1",
          "foundation",
          "Which is a safety rule for riding a bike?",
          [
            ["a", "Wear a helmet"],
            ["b", "Ride without hands"],
            ["c", "Ignore traffic"],
            ["d", "Ride at night without lights"],
          ],
          "a",
          [
            [
              "definition",
              "Safety equipment",
              "Protective equipment such as helmets reduces injury risk.",
            ],
          ],
          [
            [
              "A helmet protects the head; other choices increase risk.",
              1,
              "B",
            ],
          ],
          "**(a)** Wear a helmet",
          ["Choosing actions that increase risk."],
        ),
        openQ(
          "pyppe-u2-l23-c1-q2",
          "core",
          2,
          "Name a hazard and a safety measure for it.",
          [
            [
              "definition",
              "Hazard and safety",
              "Hazards are danger sources; safety measures prevent harm.",
            ],
          ],
          [
            ["Name a hazard such as wet floor or sharp tool.", 1, "M"],
            ["Name a measure such as warning sign or gloves.", 1, "A"],
          ],
          "Example: wet floor → warning sign; sharp tool → gloves/adult help.",
          {
            commonErrors: [
              "Hazard without measure.",
              "Measure without hazard.",
            ],
          },
        ),
        openQ(
          "pyppe-u2-l23-c1-q3",
          "challenge",
          3,
          "Explain why checking equipment before activity is important.",
          [
            [
              "principle",
              "Equipment checks",
              "Checking gear prevents equipment failure and injury.",
            ],
          ],
          [
            ["Faulty equipment can fail during use.", 1, "M"],
            ["Checks identify problems before they cause harm.", 1, "M"],
            ["Conclude that preparation improves safety.", 1, "A"],
          ],
          "Checking equipment before use prevents failures and injuries during activity.",
          {
            commonErrors: [
              "Assuming equipment is always safe.",
              "Ignoring checks to save time.",
            ],
          },
        ),
        openQ(
          "pyppe-u2-l23-c1-q4",
          "challenge",
          6,
          "Students want to climb a tree in the schoolyard.",
          [
            [
              "context",
              "Risk assessment",
              "Climbing involves hazards that need assessment and alternatives.",
            ],
          ],
          [
            ["a", "Name two hazards of tree climbing.", 1, "M"],
            ["a", "Examples: falls, weak branches, sharp twigs.", 1, "A"],
            ["b", "Suggest two safe alternatives.", 1, "M"],
            [
              "b",
              "Examples: supervised climbing wall or rope course with equipment.",
              1,
              "R",
            ],
            [
              "c",
              "Explain why adults should supervise risky activities.",
              1,
              "M",
            ],
            [
              "c",
              "Adults can assess risk, enforce rules and respond to emergencies.",
              1,
              "A",
            ],
          ],
          "(a) Falls, weak branches. (b) Climbing wall/supervised course. (c) Adults assess risk and respond.",
          {
            parts: [
              { label: "a", prompt: "Name two hazards.", marks: 2 },
              { label: "b", prompt: "Suggest two alternatives.", marks: 2 },
              { label: "c", prompt: "Explain supervision.", marks: 2 },
            ],
            commonErrors: ["Ignoring hazards.", "No safe alternative."],
          },
        ),
        mcqQ(
          "pyppe-u2-l23-c1-q5",
          "foundation",
          "A hazard is...",
          [
            ["a", "Something that could cause harm"],
            ["b", "A safe playground"],
            ["c", "A safety helmet"],
            ["d", "A warning sign"],
          ],
          "a",
          [
            [
              "definition",
              "Hazard",
              "A hazard is a source of danger such as a wet floor or sharp object.",
            ],
          ],
          [
            [
              "Hazards are danger sources; helmets and signs are protections.",
              1,
              "B",
            ],
          ],
          "**(a)** Something that could cause harm",
          ["Confusing hazards with safety measures."],
        ),
        mcqQ(
          "pyppe-u2-l23-c1-q6",
          "core",
          "Why is assessing risk important before an activity?",
          [
            ["a", "It helps identify dangers and choose precautions"],
            ["b", "It removes all danger"],
            ["c", "It makes activities boring"],
            ["d", "It is only for teachers"],
          ],
          "a",
          [
            [
              "principle",
              "Risk assessment",
              "Spotting hazards and judging risk guides safe choices.",
            ],
          ],
          [
            [
              "Assessment identifies what could go wrong so precautions can be taken.",
              1,
              "B",
            ],
          ],
          "**(a)** It helps identify dangers and choose precautions",
          ["Thinking assessment eliminates risk completely."],
        ),
        mcqQ(
          "pyppe-u2-l23-c1-q7",
          "foundation",
          "Which is a hazard in a schoolyard?",
          [
            ["a", "A wet floor or broken swing"],
            ["b", "A helmet"],
            ["c", "A safety rule"],
            ["d", "A warning cone"],
          ],
          "a",
          [
            [
              "definition",
              "Hazard",
              "Wet floors and broken equipment are hazard examples.",
            ],
          ],
          [
            [
              "Wet floors and broken swings could cause harm; gear and rules protect.",
              1,
              "B",
            ],
          ],
          "**(a)** A wet floor or broken swing",
          ["Confusing hazards with safety equipment."],
        ),
        mcqQ(
          "pyppe-u2-l23-c1-q8",
          "core",
          "Why do safety rules exist in activities?",
          [
            ["a", "To protect everyone's safety and keep play enjoyable"],
            ["b", "To stop all fun"],
            ["c", "To confuse players"],
            ["d", "To make games harder"],
          ],
          "a",
          [
            [
              "principle",
              "Safety rules",
              "Rules protect safety so everyone can enjoy activities.",
            ],
          ],
          [["Safety rules prevent harm while allowing fun.", 1, "B"]],
          "**(a)** To protect everyone's safety and keep play enjoyable",
          ["Thinking rules only restrict."],
        ),
        mcqQ(
          "pyppe-u2-l23-c1-q9",
          "challenge",
          "Why should equipment be checked before use?",
          [
            ["a", "Faulty gear can fail during activity and cause injury"],
            ["b", "Checks are pointless"],
            ["c", "Equipment never fails"],
            ["d", "Checks waste time only"],
          ],
          "a",
          [
            [
              "principle",
              "Equipment checks",
              "Checking gear prevents equipment failure and injury.",
            ],
          ],
          [["Pre-use checks find problems before they cause harm.", 1, "B"]],
          "**(a)** Faulty gear can fail during activity and cause injury",
          ["Assuming equipment is always safe."],
        ),
        mcqQ(
          "pyppe-u2-l23-c1-q10",
          "core",
          "Which protective equipment suits cycling?",
          [
            ["a", "A helmet"],
            ["b", "A swimsuit"],
            ["c", "A raincoat"],
            ["d", "A scarf"],
          ],
          "a",
          [
            [
              "definition",
              "Protective equipment",
              "Helmets protect the head during cycling.",
            ],
          ],
          [
            [
              "Helmets reduce head injury risk; other items do not protect cycling.",
              1,
              "B",
            ],
          ],
          "**(a)** A helmet",
          ["Choosing non-protective items."],
        ),
        mcqQ(
          "pyppe-u2-l23-c1-q11",
          "foundation",
          "What should you do if you notice a hazard?",
          [
            ["a", "Tell an adult or move away from it"],
            ["b", "Ignore it"],
            ["c", "Play near it anyway"],
            ["d", "Hide it from others"],
          ],
          "a",
          [
            [
              "skill",
              "Hazard response",
              "Reporting or avoiding hazards keeps people safe.",
            ],
          ],
          [["Adults can fix hazards; avoiding them prevents harm.", 1, "B"]],
          "**(a)** Tell an adult or move away from it",
          ["Ignoring or approaching hazards."],
        ),
        openQ(
          "pyppe-u2-l23-c1-q12",
          "core",
          2,
          "Name a hazard you might find at home or school and one way to make it safer.",
          [
            [
              "definition",
              "Hazard and precaution",
              "Hazards need identification and mitigation.",
            ],
          ],
          [
            ["Name a hazard such as a wet floor or sharp corner.", 1, "M"],
            ["Name a precaution such as a warning sign or padding.", 1, "A"],
          ],
          "Example: loose rug → tape it down; sharp corner → cushion it.",
          {
            commonErrors: [
              "Hazard without precaution.",
              "Only naming one side.",
            ],
          },
        ),
        openQ(
          "pyppe-u2-l23-c1-q13",
          "core",
          3,
          "Explain the difference between a hazard and a risk.",
          [
            [
              "definition",
              "Hazard versus risk",
              "Hazard is the danger source; risk is the chance of harm.",
            ],
          ],
          [
            ["Hazard is the source of danger, like a wet floor.", 1, "M"],
            ["Risk is the chance harm happens if you slip.", 1, "M"],
            [
              "Conclude that managing risk means reducing hazard or exposure.",
              1,
              "A",
            ],
          ],
          "Hazard is the danger source; risk is the chance of harm occurring.",
          {
            commonErrors: [
              "Using the terms interchangeably.",
              "No example given.",
            ],
          },
        ),
        openQ(
          "pyppe-u2-l23-c1-q14",
          "challenge",
          4,
          "Before a class goes to the playground, the teacher asks 'What could go wrong?'",
          [
            [
              "context",
              "Pre-activity safety",
              "Asking about risks before an activity builds safety habits.",
            ],
            [
              "principle",
              "Risk awareness",
              "Identifying possible harms allows prevention.",
            ],
          ],
          [
            ["a", "Name two possible risks on the playground.", 1, "M"],
            ["a", "Examples: falls, collisions, wet surfaces.", 1, "A"],
            ["b", "Suggest one precaution for each.", 1, "M"],
            [
              "b",
              "Example: check equipment, take turns on busy equipment.",
              1,
              "R",
            ],
          ],
          "(a) Falls/collisions. (b) Check equipment, take turns.",
          {
            parts: [
              { label: "a", prompt: "Name two risks.", marks: 2 },
              { label: "b", prompt: "Suggest two precautions.", marks: 2 },
            ],
            commonErrors: ["Risks unrelated to playground.", "No precautions."],
          },
        ),
        openQ(
          "pyppe-u2-l23-c1-q15",
          "challenge",
          6,
          "Create a 'Safety Check' for sports day.",
          [
            [
              "skill",
              "Safety planning",
              "A safety check identifies hazards, equipment needs and rules.",
            ],
            [
              "context",
              "Sports day",
              "The check should cover the main activities planned.",
            ],
          ],
          [
            ["a", "Name two hazards to check for.", 1, "M"],
            [
              "a",
              "Examples: wet ground, damaged equipment, sharp edges.",
              1,
              "A",
            ],
            ["b", "Name two safety preparations.", 1, "M"],
            [
              "b",
              "Examples: check gear, have water and first-aid ready, clear area.",
              1,
              "R",
            ],
            ["c", "Explain why adults should supervise.", 1, "M"],
            [
              "c",
              "Adults can spot risks, enforce rules and respond to injuries.",
              1,
              "A",
            ],
          ],
          "(a) Two hazards. (b) Two preparations. (c) Adults assess and respond.",
          {
            parts: [
              { label: "a", prompt: "Name two hazards.", marks: 2 },
              { label: "b", prompt: "Name two preparations.", marks: 2 },
              { label: "c", prompt: "Explain supervision.", marks: 2 },
            ],
            commonErrors: [
              "No equipment checks.",
              "Ignoring supervision need.",
            ],
          },
        ),
        {
          id: "pyppe-u2-l23-c1-q16",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A playground inspection finds 5 hazard spots and 3 safe spots. (a) How many spots were inspected in total? (b) If 2 hazards are fixed, how many hazards remain?",
          parts: [
            { label: "a", prompt: "Total spots inspected.", marks: 1 },
            { label: "b", prompt: "Hazards remaining after fixes.", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 8 },
              { label: "b", answer: 3 },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Adding and subtracting",
                "Add hazard and safe spots; subtract fixed hazards.",
              ],
            ],
            [
              ["a", "5 hazards plus 3 safe spots gives 8 spots total.", 1, "M"],
              [
                "b",
                "5 hazards minus 2 fixed gives 3 hazards remaining.",
                1,
                "M",
              ],
            ],
            "(a) 8 spots; (b) 3 hazards",
            ["Mixing hazards with safe spots or subtracting incorrectly."],
          ),
        },
      ],
    },
    {
      id: "pyppe-u2-adventure",
      title: "Adventure challenges and consent",
      skill:
        "Participate safely in adventure challenges and respect personal boundaries and consent.",
      lesson: {
        sections: [
          {
            heading: "Challenges build confidence",
            body: "**Adventure challenges** are activities that require effort, problem-solving and teamwork, such as ropes courses, orienteering or obstacle tasks. They help students test limits, build resilience and trust others.",
          },
          {
            heading: "Consent and boundaries",
            body: "Before physical contact or risky participation, people should ask and respect answers. **Consent** means agreeing freely, and anyone can say no or stop. Safety and respect come before challenge.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pyppe-u2-l23-c2-q1",
          "foundation",
          "What does consent mean in adventure activities?",
          [
            ["a", "Doing what others want even if uncomfortable"],
            ["b", "Agreeing freely and being able to stop"],
            ["c", "Never asking questions"],
            ["d", "Following peer pressure"],
          ],
          "b",
          [
            [
              "definition",
              "Consent",
              "Consent means free agreement and the right to stop.",
            ],
          ],
          [
            [
              "Consent requires free agreement and ability to stop; pressure is not consent.",
              1,
              "B",
            ],
          ],
          "**(b)** Agreeing freely and being able to stop",
          ["Confusing consent with pressure."],
        ),
        openQ(
          "pyppe-u2-l23-c2-q2",
          "core",
          2,
          "Name two benefits of adventure challenges.",
          [
            [
              "principle",
              "Adventure benefits",
              "Challenges build confidence, teamwork and problem-solving.",
            ],
          ],
          [
            ["Name one benefit such as confidence or teamwork.", 1, "M"],
            [
              "Name a second benefit such as resilience or problem-solving.",
              1,
              "A",
            ],
          ],
          "Examples: confidence, teamwork, resilience, problem-solving, trust.",
          { commonErrors: ["Only naming fear.", "Only one benefit."] },
        ),
        openQ(
          "pyppe-u2-l23-c2-q3",
          "challenge",
          3,
          "Explain why saying 'no' should always be respected in adventure challenges.",
          [
            [
              "principle",
              "Boundaries",
              "Respecting 'no' protects safety, dignity and trust.",
            ],
          ],
          [
            ["Forcing participation can cause harm or distress.", 1, "M"],
            ["Respect builds trust and allows safer participation.", 1, "M"],
            ["Conclude that boundaries are part of safety.", 1, "A"],
          ],
          "Respecting 'no' protects people and builds trust, which is essential for safe adventure activities.",
          {
            commonErrors: [
              "Thinking challenges require forcing participation.",
              "Ignoring personal boundaries.",
            ],
          },
        ),
        openQ(
          "pyppe-u2-l23-c2-q4",
          "challenge",
          6,
          "A group must cross a low ropes course.",
          [
            [
              "context",
              "Adventure challenge",
              "The challenge requires planning, safety and teamwork.",
            ],
            [
              "skill",
              "Risk management",
              "Assess equipment, rules, roles and consent.",
            ],
          ],
          [
            ["a", "Name two safety checks before starting.", 1, "M"],
            [
              "a",
              "Examples: check harnesses, confirm instructor, clear area.",
              1,
              "A",
            ],
            ["b", "Explain how the group can support each other.", 1, "M"],
            [
              "b",
              "Examples: spot partners, communicate, encourage without forcing.",
              1,
              "R",
            ],
            ["c", "Suggest one way to include hesitant participants.", 1, "M"],
            [
              "c",
              "Example: let them choose an easier role or observe first.",
              1,
              "A",
            ],
          ],
          "(a) Check harnesses, instructor. (b) Spot, communicate, encourage. (c) Easier role/observe.",
          {
            parts: [
              { label: "a", prompt: "Name two safety checks.", marks: 2 },
              { label: "b", prompt: "Explain support.", marks: 2 },
              { label: "c", prompt: "Suggest inclusion.", marks: 2 },
            ],
            commonErrors: [
              "Skipping safety checks.",
              "Forcing hesitant students.",
            ],
          },
        ),
        mcqQ(
          "pyppe-u2-l23-c2-q5",
          "foundation",
          "Which is an example of an adventure challenge?",
          [
            ["a", "A ropes course or orienteering activity"],
            ["b", "Sitting at a desk all day"],
            ["c", "Watching a video"],
            ["d", "Reading quietly"],
          ],
          "a",
          [
            [
              "definition",
              "Adventure challenge",
              "Challenges require effort, problem-solving and teamwork.",
            ],
          ],
          [
            [
              "Ropes courses and orienteering are adventure challenges.",
              1,
              "B",
            ],
          ],
          "**(a)** A ropes course or orienteering activity",
          ["Confusing passive activities with challenges."],
        ),
        mcqQ(
          "pyppe-u2-l23-c2-q6",
          "core",
          "What does it mean to 'spot' a partner in climbing?",
          [
            ["a", "Stay close and ready to catch or guide them"],
            ["b", "Watch from far away"],
            ["c", "Ignore them completely"],
            ["d", "Climb faster than them"],
          ],
          "a",
          [
            [
              "skill",
              "Spotting",
              "Spotting means staying ready to support a climber's safety.",
            ],
          ],
          [["Spotting provides physical backup and reassurance.", 1, "B"]],
          "**(a)** Stay close and ready to catch or guide them",
          ["Underestimating the spotter's role."],
        ),
        mcqQ(
          "pyppe-u2-l23-c2-q7",
          "foundation",
          "Before joining an adventure challenge, you should...",
          [
            ["a", "Check equipment and listen to the instructor"],
            ["b", "Rush ahead without listening"],
            ["c", "Ignore safety rules"],
            ["d", "Skip the briefing"],
          ],
          "a",
          [
            [
              "principle",
              "Preparation",
              "Checking gear and briefing prepares safe participation.",
            ],
          ],
          [["Preparation prevents accidents and builds confidence.", 1, "B"]],
          "**(a)** Check equipment and listen to the instructor",
          ["Skipping preparation steps."],
        ),
        mcqQ(
          "pyppe-u2-l23-c2-q8",
          "core",
          "Why is problem-solving part of adventure challenges?",
          [
            [
              "a",
              "Challenges often require figuring out how to complete tasks safely",
            ],
            ["b", "There are never obstacles"],
            ["c", "Instructors solve everything"],
            ["d", "Problem-solving is only for maths"],
          ],
          "a",
          [
            [
              "principle",
              "Challenge benefits",
              "Adventure tasks build problem-solving and resilience.",
            ],
          ],
          [
            [
              "Working out safe ways through tasks builds thinking skills.",
              1,
              "B",
            ],
          ],
          "**(a)** Challenges often require figuring out how to complete tasks safely",
          ["Thinking challenges are only physical."],
        ),
        mcqQ(
          "pyppe-u2-l23-c2-q9",
          "challenge",
          "Why is it important that anyone can stop an activity?",
          [
            ["a", "Stopping protects safety and respects personal limits"],
            ["b", "Stopping ruins the fun for everyone"],
            ["c", "People should never stop"],
            ["d", "Only leaders can stop"],
          ],
          "a",
          [
            [
              "principle",
              "Right to stop",
              "Anyone may stop for safety or comfort; respect is required.",
            ],
          ],
          [["The right to stop protects people and builds trust.", 1, "B"]],
          "**(a)** Stopping protects safety and respects personal limits",
          ["Thinking stopping is weakness."],
        ),
        mcqQ(
          "pyppe-u2-l23-c2-q10",
          "core",
          "How can a group support a hesitant participant?",
          [
            ["a", "Encourage without forcing and offer an easier role"],
            ["b", "Push them to join immediately"],
            ["c", "Laugh at their fear"],
            ["d", "Leave them out entirely"],
          ],
          "a",
          [
            [
              "principle",
              "Inclusive support",
              "Support means encouraging while respecting boundaries.",
            ],
          ],
          [
            [
              "Gentle encouragement and options respect comfort levels.",
              1,
              "B",
            ],
          ],
          "**(a)** Encourage without forcing and offer an easier role",
          ["Choosing pressure or exclusion."],
        ),
        openQ(
          "pyppe-u2-l23-c2-q11",
          "core",
          2,
          "Name two benefits of adventure challenges and one safety rule that supports them.",
          [
            [
              "principle",
              "Adventure and safety",
              "Challenges build skills while safety rules protect participants.",
            ],
          ],
          [
            ["Name two benefits such as confidence or teamwork.", 1, "M"],
            ["Name a safety rule such as listening to the instructor.", 1, "A"],
          ],
          "Example: confidence and teamwork; safety rule = follow instructions.",
          { commonErrors: ["Benefits without safety.", "Only one benefit."] },
        ),
        openQ(
          "pyppe-u2-l23-c2-q12",
          "core",
          3,
          "Explain why trust is important in adventure challenges.",
          [
            [
              "principle",
              "Trust in challenges",
              "Trust lets participants rely on partners and instructors.",
            ],
          ],
          [
            ["Trust allows people to feel safe while taking part.", 1, "M"],
            ["It supports teamwork and honest communication.", 1, "M"],
            ["Conclude that trust makes challenges more enjoyable.", 1, "A"],
          ],
          "Trust makes participants feel safe and supports teamwork during challenges.",
          {
            commonErrors: [
              "Thinking trust is optional.",
              "Ignoring safety link.",
            ],
          },
        ),
        openQ(
          "pyppe-u2-l23-c2-q13",
          "challenge",
          4,
          "During a low ropes course, a student freezes halfway across.",
          [
            [
              "context",
              "Hesitant participant",
              "Freezing is a sign to stop and support, not push.",
            ],
            [
              "principle",
              "Consent and support",
              "Respecting hesitation protects safety and trust.",
            ],
          ],
          [
            ["a", "Name two appropriate responses from the group.", 1, "M"],
            [
              "a",
              "Examples: stop safely, encourage calmly, offer to go back.",
              1,
              "A",
            ],
            ["b", "Explain why pressuring them would be wrong.", 1, "M"],
            [
              "b",
              "Pressure can cause accidents or distress and breaks trust.",
              1,
              "R",
            ],
          ],
          "(a) Stop safely/encourage. (b) Pressure causes harm and breaks trust.",
          {
            parts: [
              { label: "a", prompt: "Name two responses.", marks: 2 },
              { label: "b", prompt: "Explain pressure risk.", marks: 2 },
            ],
            commonErrors: ["Forcing continuation.", "No safe response."],
          },
        ),
        openQ(
          "pyppe-u2-l23-c2-q14",
          "challenge",
          6,
          "Plan a safe orienteering activity for a class.",
          [
            [
              "skill",
              "Adventure planning",
              "Planning includes safety, roles, consent and debrief.",
            ],
            [
              "context",
              "Orienteering activity",
              "The plan should suit the class and space available.",
            ],
          ],
          [
            ["a", "Name two safety preparations.", 1, "M"],
            [
              "a",
              "Examples: clear boundaries, adult supervision, check equipment.",
              1,
              "A",
            ],
            ["b", "Explain how teams will support each other.", 1, "M"],
            ["b", "Pairs can navigate together and share the map.", 1, "R"],
            ["c", "Suggest one way to include hesitant students.", 1, "M"],
            [
              "c",
              "Example: let them choose an easier route or observe first.",
              1,
              "A",
            ],
          ],
          "(a) Two preparations. (b) Pairs navigate together. (c) Easier route/observe.",
          {
            parts: [
              { label: "a", prompt: "Name two preparations.", marks: 2 },
              { label: "b", prompt: "Explain team support.", marks: 2 },
              { label: "c", prompt: "Suggest inclusion.", marks: 2 },
            ],
            commonErrors: ["No safety prep.", "Forcing hesitant students."],
          },
        ),
        {
          id: "pyppe-u2-l23-c2-q15",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A class of 12 students does an adventure day in 3 groups. (a) If each group has the same number of students, how many students are in each group? (b) If each group completes 4 challenges, how many challenges are completed in total?",
          parts: [
            { label: "a", prompt: "Students per group.", marks: 1 },
            { label: "b", prompt: "Total challenges completed.", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 4 },
              { label: "b", answer: 12 },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Dividing and multiplying",
                "Divide students by groups; multiply groups by challenges each.",
              ],
            ],
            [
              [
                "a",
                "12 students divided by 3 groups gives 4 students per group.",
                1,
                "M",
              ],
              [
                "b",
                "3 groups completing 4 challenges each gives 12 challenges.",
                1,
                "M",
              ],
            ],
            "(a) 4 students; (b) 12 challenges",
            ["Dividing or multiplying by the wrong number."],
          ),
        },
        {
          id: "pyppe-u2-l23-c2-q16",
          difficulty: "core",
          totalMarks: 2,
          stem: "Before a ropes activity, each participant must do 3 safety checks. There are 8 participants. (a) How many safety checks must be done in total? (b) If each check takes about 1 minute, how many minutes of checking is needed?",
          parts: [
            { label: "a", prompt: "Total safety checks needed.", marks: 1 },
            { label: "b", prompt: "Total minutes of checking.", marks: 1 },
          ],
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 24 },
              { label: "b", answer: 24, unit: "minutes" },
            ],
          },
          markscheme: ms(
            [
              [
                "method",
                "Multiplying",
                "Multiply checks per person by participants; each check takes a minute.",
              ],
            ],
            [
              ["a", "3 checks by 8 participants gives 24 checks.", 1, "M"],
              [
                "b",
                "24 checks at about 1 minute each gives about 24 minutes.",
                1,
                "M",
              ],
            ],
            "(a) 24 checks; (b) 24 minutes",
            ["Multiplying by the wrong group size."],
          ),
        },
      ],
    },
  ],
};

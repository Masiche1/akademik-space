import type { Lesson } from "../../../types.ts";
import { mcqQ, openQ } from "../helpers.ts";

export const lesson33: Lesson = {
  id: "pypa-u3-lesson-3-3",
  code: "3-3",
  title: "Collaborative Arts and Community",
  goal: "I CAN work with others to create art and use artistic projects to support community understanding or action.",
  standards: [
    "PYP Arts: Creating",
    "PYP Arts: Presenting",
    "PYP transdisciplinary theme: How We Organize Ourselves",
    "PYP transdisciplinary theme: Sharing the Planet",
  ],
  vocabulary: [
    {
      term: "Collaboration",
      definition:
        "Working together to create something by sharing ideas and roles.",
    },
    { term: "Ensemble", definition: "A group performing together as one." },
    {
      term: "Community art",
      definition:
        "Art created with or for a community to express shared ideas or issues.",
    },
    { term: "Role", definition: "A person's part in a collaborative artwork." },
    {
      term: "Consensus",
      definition: "A decision that the group agrees on after discussion.",
    },
    {
      term: "Audience",
      definition: "The people who experience the finished artwork.",
    },
  ],
  concepts: [
    {
      id: "pypa-u3-collaboration",
      title: "Collaboration in the arts",
      skill:
        "Use teamwork, roles and communication to create performances and artworks with others.",
      lesson: {
        sections: [
          {
            heading: "Many hands make art",
            body: "Collaborative art uses many ideas and skills. In a play, students may act, build sets, make costumes or direct. In music, some play instruments while others sing. Clear roles help everyone contribute.",
          },
          {
            heading: "Communication keeps art together",
            body: "Groups need to listen, share ideas and agree on a vision. Disagreements can be creative if handled respectfully. Rehearsing, giving feedback and practising together turn individual ideas into a shared artwork.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypa-u3-l33-c1-q1",
          "foundation",
          "What is collaboration in art?",
          [
            ["a", "One person doing everything alone"],
            ["b", "Working together and sharing roles"],
            ["c", "Copying another artist"],
            ["d", "Avoiding feedback"],
          ],
          "b",
          [
            [
              "definition",
              "Collaboration",
              "Collaboration means working together by sharing ideas and roles.",
            ],
          ],
          [
            [
              "Collaboration involves shared work and roles; solo work or copying is different.",
              1,
              "B",
            ],
          ],
          "**(b)** Working together and sharing roles",
          ["Confusing collaboration with individual work."],
        ),
        openQ(
          "pypa-u3-l33-c1-q2",
          "core",
          2,
          "Name two roles students might take in a class play.",
          [
            [
              "definition",
              "Roles",
              "Roles divide tasks such as acting, sets, costumes, music or directing.",
            ],
          ],
          [
            ["Name one role such as actor or set designer.", 1, "M"],
            ["Name a second role such as costume maker or director.", 1, "A"],
          ],
          "Examples: actor, director, set builder, costume designer, musician, stage manager.",
          {
            commonErrors: ["Only naming actors.", "Roles without clear tasks."],
          },
        ),
        openQ(
          "pypa-u3-l33-c1-q3",
          "challenge",
          3,
          "Explain why clear communication matters in collaborative art.",
          [
            [
              "principle",
              "Communication",
              "Shared understanding keeps timing, roles and vision aligned.",
            ],
          ],
          [
            ["Different roles need to coordinate timing and cues.", 1, "M"],
            [
              "Communication prevents mistakes and supports a shared vision.",
              1,
              "M",
            ],
            ["Conclude that communication strengthens collaboration.", 1, "A"],
          ],
          "Clear communication keeps roles, timing and ideas aligned so the group creates a unified artwork.",
          {
            commonErrors: [
              "Ignoring role coordination.",
              "Saying communication is unnecessary.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l33-c1-q4",
          "challenge",
          6,
          "Plan a group mural about 'Our Community.'",
          [
            [
              "context",
              "Collaborative project",
              "The mural should reflect many voices and a shared theme.",
            ],
            [
              "skill",
              "Collaborative planning",
              "Assign roles, agree ideas and plan presentation.",
            ],
          ],
          [
            ["a", "Name two roles students could take.", 1, "M"],
            [
              "a",
              "Examples: sketch planner, colour painter, message writer, presenter.",
              1,
              "A",
            ],
            [
              "b",
              "Explain how the group could include everyone's ideas.",
              1,
              "M",
            ],
            [
              "b",
              "Example: brainstorm, vote on symbols, let each student paint a section.",
              1,
              "R",
            ],
            ["c", "Suggest one way to present the finished mural.", 1, "M"],
            [
              "c",
              "Example: hold a gallery walk or explain symbols to parents.",
              1,
              "A",
            ],
          ],
          "(a) Planner, painter, writer, presenter. (b) Brainstorm/vote/sections. (c) Gallery walk or explanation.",
          {
            parts: [
              { label: "a", prompt: "Name two roles.", marks: 2 },
              { label: "b", prompt: "Explain idea inclusion.", marks: 2 },
              { label: "c", prompt: "Suggest presentation.", marks: 2 },
            ],
            commonErrors: [
              "One person does all work.",
              "No plan for sharing ideas.",
            ],
          },
        ),
        mcqQ(
          "pypa-u3-l33-c1-q5",
          "foundation",
          "In a group art project, what is a 'role'?",
          [
            ["a", "The final artwork"],
            ["b", "A person's part or job in the project"],
            ["c", "A type of material"],
            ["d", "The audience"],
          ],
          "b",
          [
            [
              "definition",
              "Role",
              "A role is the specific part or job each person takes in collaborative work.",
            ],
          ],
          [
            [
              "Roles divide tasks; audience and materials are different things.",
              1,
              "B",
            ],
          ],
          "**(b)** A person's part or job in the project",
          ["Confusing roles with materials or audience."],
        ),
        mcqQ(
          "pypa-u3-l33-c1-q6",
          "foundation",
          "What is 'consensus' in a group?",
          [
            ["a", "One person decides alone"],
            ["b", "A decision the whole group agrees on after discussion"],
            ["c", "A type of artwork"],
            ["d", "A voting machine"],
          ],
          "b",
          [
            [
              "definition",
              "Consensus",
              "Consensus is a group decision everyone agrees on after discussion.",
            ],
          ],
          [
            [
              "Consensus = group agreement; one person deciding is not consensus.",
              1,
              "B",
            ],
          ],
          "**(b)** A decision the whole group agrees on after discussion",
          ["Confusing consensus with majority rule or solo choice."],
        ),
        mcqQ(
          "pypa-u3-l33-c1-q7",
          "core",
          "Why do groups divide roles in a collaborative artwork?",
          [
            ["a", "To make work harder"],
            ["b", "So everyone can contribute and the work stays organised"],
            ["c", "To avoid talking"],
            ["d", "Because rules require it"],
          ],
          "b",
          [
            [
              "principle",
              "Role division",
              "Clear roles organise work and let different skills contribute.",
            ],
          ],
          [["Roles organise work and use everyone's strengths.", 1, "B"]],
          "**(b)** So everyone can contribute and the work stays organised",
          ["Thinking roles are just extra steps."],
        ),
        mcqQ(
          "pypa-u3-l33-c1-q8",
          "core",
          "What should group members do when they disagree about an art idea?",
          [
            ["a", "Shout until someone wins"],
            ["b", "Listen, discuss and find a compromise"],
            ["c", "Quit the project"],
            ["d", "Ignore the others"],
          ],
          "b",
          [
            [
              "technique",
              "Handling disagreement",
              "Respectful discussion and compromise keep collaboration working.",
            ],
          ],
          [
            [
              "Listening and compromising resolve disagreements constructively.",
              1,
              "B",
            ],
          ],
          "**(b)** Listen, discuss and find a compromise",
          ["Thinking conflict should end collaboration."],
        ),
        mcqQ(
          "pypa-u3-l33-c1-q9",
          "challenge",
          "Why is it bad when one person does all the work in a group art project?",
          [
            ["a", "It is faster"],
            ["b", "It wastes others' skills, ideas and makes work unfair"],
            ["c", "It is always fine"],
            ["d", "Groups are unnecessary"],
          ],
          "b",
          [
            [
              "principle",
              "Collaboration",
              "Shared work uses many ideas and skills; one person loses those benefits.",
            ],
          ],
          [
            [
              "One person working alone misses others' skills and ideas and is unfair.",
              1,
              "B",
            ],
          ],
          "**(b)** It wastes others' skills, ideas and makes work unfair",
          ["Thinking solo work is more efficient always."],
        ),
        {
          id: "pypa-u3-l33-c1-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A group of 8 students makes a play. Each of the 4 roles (actor, set builder, costume maker, musician) has 2 students. (a) How many roles are there? (b) How many students are in each role?",
          response: {
            type: "numeric",
            parts: [
              { label: "Roles", answer: 4 },
              { label: "Students per role", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Counting roles",
                statement:
                  "Roles and students per role can be counted directly from a description.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Count the roles listed: actor, set builder, costume maker, musician = 4.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Read how many students are in each role: 2.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 4 (b) 2",
            commonErrors: [
              "Counting students instead of roles.",
              "Adding all students for part (b).",
            ],
          },
        },
        openQ(
          "pypa-u3-l33-c1-q11",
          "core",
          2,
          "Name two skills needed for good teamwork in a group art project.",
          [
            [
              "skill",
              "Teamwork",
              "Collaboration needs communication, listening, sharing and reliability.",
            ],
          ],
          [
            ["Name one skill such as listening or communicating.", 1, "M"],
            [
              "Name a second such as sharing ideas or meeting deadlines.",
              1,
              "A",
            ],
          ],
          "Examples: listening, communicating clearly, sharing ideas, helping others, finishing your part.",
          {
            commonErrors: [
              "Only naming one skill.",
              "Skills unrelated to teamwork.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l33-c1-q12",
          "core",
          2,
          "Describe how a group could make sure everyone's ideas are heard in an art project.",
          [
            [
              "technique",
              "Inclusive collaboration",
              "Groups can brainstorm, vote or assign sections so all voices count.",
            ],
          ],
          [
            ["Name one method such as brainstorming or voting.", 1, "M"],
            [
              "Explain how it includes everyone, e.g. each person paints a section.",
              1,
              "A",
            ],
          ],
          "Example: brainstorm ideas together, vote on the best, let each student contribute a part.",
          {
            commonErrors: [
              "One person deciding everything.",
              "No method for sharing ideas.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l33-c1-q13",
          "challenge",
          3,
          "Explain why rehearsal matters for a group performance.",
          [
            [
              "principle",
              "Rehearsal",
              "Rehearsal builds timing, cues and coordination so the group performs as one.",
            ],
          ],
          [
            ["Group members must learn cues and timing together.", 1, "M"],
            [
              "Rehearsal practises coordination and fixes mistakes safely.",
              1,
              "M",
            ],
            ["Conclude rehearsal turns individuals into an ensemble.", 1, "A"],
          ],
          "Rehearsal builds timing, cues and coordination, turning individual performers into a united ensemble.",
          {
            commonErrors: [
              "Thinking rehearsal is only for solo acts.",
              "Ignoring coordination.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l33-c1-q14",
          "challenge",
          3,
          "Compare working alone and working in a group for an artwork. Name one advantage of each.",
          [
            [
              "comparison",
              "Solo vs group art",
              "Solo offers full control; group offers more ideas and shared skills.",
            ],
          ],
          [
            ["Solo advantage: full control over every decision.", 1, "M"],
            ["Group advantage: more ideas and combined skills.", 1, "M"],
            ["Conclude choice depends on the project's needs.", 1, "A"],
          ],
          "Solo gives control; group gives more ideas and skills — choice depends on the project.",
          {
            commonErrors: [
              "Saying one is always better.",
              "Naming advantages without comparison.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l33-c1-q15",
          "challenge",
          6,
          "Plan roles for a class band performance of a short song.",
          [
            [
              "context",
              "Group performance",
              "The band needs clear roles so everyone contributes to the sound.",
            ],
            [
              "skill",
              "Collaborative planning",
              "Assign roles, agree on timing and plan presentation.",
            ],
          ],
          [
            ["a", "Name two or more roles needed for the band.", 1, "M"],
            [
              "a",
              "Examples: singer, drummer, guitarist, keyboard player.",
              1,
              "A",
            ],
            ["b", "Explain how the group will stay together.", 1, "M"],
            [
              "b",
              "Example: watch the leader, keep the beat, practise cues.",
              1,
              "R",
            ],
            ["c", "Suggest one way to present the performance.", 1, "M"],
            [
              "c",
              "Example: perform for another class or record a video.",
              1,
              "A",
            ],
          ],
          "(a) Singer, drummer, guitarist. (b) Watch leader, keep beat. (c) Perform for another class.",
          {
            parts: [
              { label: "a", prompt: "Name roles.", marks: 2 },
              { label: "b", prompt: "Explain staying together.", marks: 2 },
              { label: "c", prompt: "Suggest presentation.", marks: 2 },
            ],
            commonErrors: ["No clear roles.", "No plan for coordination."],
          },
        ),
        mcqQ(
          "pypa-u3-l33-c1-q16",
          "challenge",
          "Which situation shows good collaboration in an art project?",
          [
            ["a", "One person does everything alone"],
            ["b", "The group votes on ideas and each member has a clear job"],
            ["c", "Everyone argues and nobody finishes"],
            ["d", "Members copy each other's work secretly"],
          ],
          "b",
          [
            [
              "principle",
              "Collaboration",
              "Good collaboration shares ideas, roles and effort toward one artwork.",
            ],
          ],
          [
            [
              "Voting plus clear jobs shows shared ideas and organised roles.",
              1,
              "B",
            ],
          ],
          "**(b)** The group votes on ideas and each member has a clear job",
          ["Confusing solo work or conflict with collaboration."],
        ),
      ],
    },
    {
      id: "pypa-u3-community-art",
      title: "Art for community action",
      skill:
        "Use artistic projects to raise awareness, celebrate community and inspire responsible action.",
      lesson: {
        sections: [
          {
            heading: "Art can start conversations",
            body: "Community art can show local issues, celebrate diversity or inspire action. Posters, songs, plays and murals can make messages visible and memorable. Art gives people a way to express what matters without only using words.",
          },
          {
            heading: "Art with purpose",
            body: "Effective community art listens to the community first. It should be accurate, respectful and inclusive. After creating, artists share the work and invite feedback, turning art into dialogue and possible action.",
          },
        ],
      },
      questions: [
        mcqQ(
          "pypa-u3-l33-c2-q1",
          "foundation",
          "Which is an example of community art?",
          [
            ["a", "A private sketchbook"],
            ["b", "A mural about neighbourhood recycling"],
            ["c", "A solo homework drawing"],
            ["d", "A secret note"],
          ],
          "b",
          [
            [
              "definition",
              "Community art",
              "Community art is made with or for a community to express shared ideas.",
            ],
          ],
          [
            [
              "A public mural about recycling expresses community purpose; private work is different.",
              1,
              "B",
            ],
          ],
          "**(b)** A mural about neighbourhood recycling",
          ["Confusing private art with community art."],
        ),
        openQ(
          "pypa-u3-l33-c2-q2",
          "core",
          2,
          "Name two purposes community art might serve.",
          [
            [
              "principle",
              "Purpose of community art",
              "It can raise awareness, celebrate identity or inspire action.",
            ],
          ],
          [
            ["Name one purpose such as raising awareness.", 1, "M"],
            [
              "Name a second purpose such as celebrating community or inspiring action.",
              1,
              "A",
            ],
          ],
          "Examples: raise awareness about recycling, celebrate local culture, inspire volunteering.",
          {
            commonErrors: [
              "Only naming decoration.",
              "Only giving one purpose.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l33-c2-q3",
          "challenge",
          3,
          "Explain why community art should listen to the community before being made.",
          [
            [
              "principle",
              "Community voice",
              "Art about a community should reflect real needs and respect local perspectives.",
            ],
          ],
          [
            ["Artists may misunderstand issues without listening.", 1, "M"],
            [
              "Community input makes art accurate, relevant and inclusive.",
              1,
              "M",
            ],
            ["Conclude that listening strengthens trust and impact.", 1, "A"],
          ],
          "Listening ensures art reflects real needs and respects community voices, making it accurate and trusted.",
          {
            commonErrors: [
              "Artists deciding alone.",
              "Ignoring local perspectives.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l33-c2-q4",
          "challenge",
          6,
          "Plan an art project to encourage kindness in your school.",
          [
            [
              "context",
              "Community action project",
              "The project should be visible, respectful and invite participation.",
            ],
            [
              "skill",
              "Artistic action planning",
              "Choose form, message, audience and evaluation.",
            ],
          ],
          [
            ["a", "Choose an art form and explain why it fits.", 1, "M"],
            [
              "a",
              "Example: poster because visible; song because memorable.",
              1,
              "A",
            ],
            ["b", "Name the message and audience.", 1, "M"],
            [
              "b",
              "Example: 'Kindness makes school better'; audience: students.",
              1,
              "R",
            ],
            ["c", "Suggest one way to measure impact.", 1, "M"],
            [
              "c",
              "Example: count kind actions reported or feedback from students.",
              1,
              "A",
            ],
          ],
          "(a) Poster/song. (b) Kindness message to students. (c) Count actions or feedback.",
          {
            parts: [
              { label: "a", prompt: "Choose art form and reason.", marks: 2 },
              { label: "b", prompt: "Name message and audience.", marks: 2 },
              { label: "c", prompt: "Suggest impact measure.", marks: 2 },
            ],
            commonErrors: ["No clear message.", "No way to evaluate."],
          },
        ),
        mcqQ(
          "pypa-u3-l33-c2-q5",
          "foundation",
          "What is 'community art'?",
          [
            ["a", "Art made alone at home"],
            ["b", "Art made with or for a community to express shared ideas"],
            ["c", "Art sold in galleries only"],
            ["d", "A private diary drawing"],
          ],
          "b",
          [
            [
              "definition",
              "Community art",
              "Community art expresses shared community ideas, issues or celebrations.",
            ],
          ],
          [
            [
              "Community art involves or serves a community; private work is different.",
              1,
              "B",
            ],
          ],
          "**(b)** Art made with or for a community to express shared ideas",
          ["Confusing private art with community art."],
        ),
        mcqQ(
          "pypa-u3-l33-c2-q6",
          "foundation",
          "Which is an example of community art?",
          [
            ["a", "A personal sketchbook"],
            ["b", "A mural celebrating local heroes"],
            ["c", "A solo homework drawing"],
            ["d", "A secret note to a friend"],
          ],
          "b",
          [
            [
              "definition",
              "Community art",
              "Community art is public and expresses shared community meaning.",
            ],
          ],
          [
            [
              "A public mural celebrates the community; private work is not community art.",
              1,
              "B",
            ],
          ],
          "**(b)** A mural celebrating local heroes",
          ["Confusing private and community art."],
        ),
        mcqQ(
          "pypa-u3-l33-c2-q7",
          "core",
          "Why should community art listen to the community before being made?",
          [
            ["a", "To save time"],
            ["b", "So it reflects real needs and respects community voices"],
            ["c", "Because art cannot be planned"],
            ["d", "To avoid working with others"],
          ],
          "b",
          [
            [
              "principle",
              "Community voice",
              "Listening ensures art is accurate, relevant and inclusive.",
            ],
          ],
          [
            [
              "Listening makes community art reflect real needs and earn trust.",
              1,
              "B",
            ],
          ],
          "**(b)** So it reflects real needs and respects community voices",
          ["Artists deciding alone without community input."],
        ),
        mcqQ(
          "pypa-u3-l33-c2-q8",
          "core",
          "Who is the 'audience' for community art?",
          [
            ["a", "Only the artists"],
            ["b", "The community members who experience it"],
            ["c", "Only other artists"],
            ["d", "Nobody in particular"],
          ],
          "b",
          [
            [
              "definition",
              "Audience",
              "The audience is everyone who sees or experiences the artwork.",
            ],
          ],
          [["Community art's audience is the community it serves.", 1, "B"]],
          "**(b)** The community members who experience it",
          ["Thinking community art has no audience."],
        ),
        mcqQ(
          "pypa-u3-l33-c2-q9",
          "challenge",
          "How can art inspire community action?",
          [
            ["a", "It cannot inspire action"],
            [
              "b",
              "Visible messages can motivate people to change behaviour or help",
            ],
            ["c", "Only words can inspire"],
            ["d", "Art only decorates"],
          ],
          "b",
          [
            [
              "principle",
              "Art and action",
              "Memorable art can start conversations and motivate community change.",
            ],
          ],
          [
            [
              "Art makes messages visible and memorable, inspiring action.",
              1,
              "B",
            ],
          ],
          "**(b)** Visible messages can motivate people to change behaviour or help",
          ["Thinking art cannot influence action."],
        ),
        {
          id: "pypa-u3-l33-c2-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A class makes 24 thank-you cards to give to 3 community centres, with the same number for each centre. (a) How many centres receive cards? (b) How many cards does each centre receive?",
          response: {
            type: "numeric",
            parts: [
              { label: "Centres", answer: 3 },
              { label: "Cards per centre", answer: 8 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Sharing equally",
                statement:
                  "When items are shared equally, each group gets total divided by number of groups.",
              },
            ],
            steps: [
              {
                reasoning: "Read the number of centres: 3.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Divide 24 cards by 3 centres to get 8 cards each.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 3 (b) 8",
            commonErrors: [
              "Multiplying instead of dividing.",
              "Forgetting cards are shared equally.",
            ],
          },
        },
        openQ(
          "pypa-u3-l33-c2-q11",
          "core",
          2,
          "Name two purposes community art might serve.",
          [
            [
              "principle",
              "Purpose of community art",
              "It can raise awareness, celebrate identity, build pride or inspire action.",
            ],
          ],
          [
            ["Name one purpose such as raising awareness.", 1, "M"],
            [
              "Name a second such as celebrating community or inspiring action.",
              1,
              "A",
            ],
          ],
          "Examples: raise awareness about an issue, celebrate local culture, inspire volunteering.",
          {
            commonErrors: [
              "Only naming decoration.",
              "Only giving one purpose.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l33-c2-q12",
          "core",
          2,
          "Describe how to make community art inclusive.",
          [
            [
              "principle",
              "Inclusive art",
              "Inclusive art invites all community voices and represents everyone fairly.",
            ],
          ],
          [
            [
              "Name one inclusion method such as asking community members for ideas.",
              1,
              "M",
            ],
            [
              "Name a second such as representing different groups fairly.",
              1,
              "A",
            ],
          ],
          "Example: ask residents what matters, involve different ages and groups, avoid stereotypes.",
          {
            commonErrors: [
              "Art made only by outsiders.",
              "Representing only one group.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l33-c2-q13",
          "challenge",
          3,
          "Explain why art can communicate what words cannot.",
          [
            [
              "principle",
              "Artistic communication",
              "Images, colours and movement can express feelings and ideas instantly.",
            ],
          ],
          [
            ["Art shows feelings through colour, image and movement.", 1, "M"],
            ["It can reach people across language barriers.", 1, "M"],
            ["Conclude art communicates powerfully beyond words.", 1, "A"],
          ],
          "Art communicates emotions and ideas through image and feeling, reaching people words cannot.",
          {
            commonErrors: [
              "Thinking words are always clearer.",
              "Ignoring emotional communication.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l33-c2-q14",
          "challenge",
          3,
          "Compare a private artwork and a community artwork in terms of purpose and audience.",
          [
            [
              "comparison",
              "Private vs community art",
              "Private art serves the maker; community art serves shared community purpose.",
            ],
          ],
          [
            [
              "Private art expresses personal ideas to a small audience.",
              1,
              "M",
            ],
            [
              "Community art expresses shared ideas to the whole community.",
              1,
              "M",
            ],
            ["Conclude purpose and audience differ fundamentally.", 1, "A"],
          ],
          "Private art serves the maker; community art serves shared community purpose and audience.",
          {
            commonErrors: [
              "Thinking all art serves the same purpose.",
              "Ignoring audience difference.",
            ],
          },
        ),
        openQ(
          "pypa-u3-l33-c2-q15",
          "challenge",
          6,
          "Plan an art project to encourage reducing waste at your school.",
          [
            [
              "context",
              "Community action project",
              "The project should be visible, clear and invite participation.",
            ],
            [
              "skill",
              "Artistic action planning",
              "Choose form, message, audience and evaluation.",
            ],
          ],
          [
            ["a", "Choose an art form and explain why it fits.", 1, "M"],
            [
              "a",
              "Example: posters because they are visible in the hallway.",
              1,
              "A",
            ],
            ["b", "Name the message and audience.", 1, "M"],
            [
              "b",
              "Example: 'Use both sides of paper'; audience: students.",
              1,
              "R",
            ],
            ["c", "Suggest one way to measure impact.", 1, "M"],
            [
              "c",
              "Example: count recycling before/after or ask for feedback.",
              1,
              "A",
            ],
          ],
          "(a) Posters — visible. (b) Reduce paper waste, audience students. (c) Count recycling change.",
          {
            parts: [
              { label: "a", prompt: "Choose art form and reason.", marks: 2 },
              { label: "b", prompt: "Name message and audience.", marks: 2 },
              { label: "c", prompt: "Suggest impact measure.", marks: 2 },
            ],
            commonErrors: ["No clear message.", "No way to evaluate."],
          },
        ),
        mcqQ(
          "pypa-u3-l33-c2-q16",
          "challenge",
          "Which shows art used with clear purpose for the community?",
          [
            ["a", "A random doodle"],
            [
              "b",
              "Posters asking people to plant trees plus a plan to water them",
            ],
            ["c", "A private sketch with no message"],
            ["d", "Art that insults a group"],
          ],
          "b",
          [
            [
              "principle",
              "Art with purpose",
              "Purposeful community art has a clear message and follow-up action.",
            ],
          ],
          [
            [
              "Clear message plus action plan shows purposeful community art.",
              1,
              "B",
            ],
          ],
          "**(b)** Posters asking people to plant trees plus a plan to water them",
          ["Confusing decoration with purpose."],
        ),
      ],
    },
  ],
};

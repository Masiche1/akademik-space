import type { Lesson } from "../../../types.ts";
import { acctTable, labeledFigure, processFigure } from "../figures.ts";

export const lesson12: Lesson = {
  id: "cips-u1-lesson-1-2",
  code: "1-2",
  title: "Stage 2 — Human Body and Senses",
  goal: "I CAN identify body parts and understand the five senses.",
  standards: [
    "Cambridge Primary Science 0097 Stage 2: humans",
    "Cambridge Primary Science 0097 framework substrands: 2Bs",
  ],
  stage: 2,
  vocabulary: [
    {
      term: "Sense",
      definition:
        "A way of finding out about the world: sight, hearing, smell, taste, touch.",
    },
    {
      term: "Skeleton",
      definition: "The framework of bones that supports the body.",
    },
    { term: "Muscle", definition: "Body tissue that helps you move." },
    {
      term: "Organ",
      definition:
        "A body part that does a specific job, like the heart or lungs.",
    },
    { term: "Healthy", definition: "In good physical condition." },
  ],
  concepts: [
    {
      id: "cips-u1-s2-body",
      title: "The human body",
      skill: "Identify major body parts and organs at Stage 2 level.",
      lesson: {
        sections: [
          {
            heading: "Body systems",
            body: "The skeleton gives the body shape and protects organs. Muscles help you move. The heart pumps blood and the lungs help you breathe.",
            figure: acctTable(
              ["Body part", "What it does"],
              [
                ["Skeleton (bones)", "Gives shape and protects organs"],
                ["Muscles", "Help you move"],
                ["Heart", "Pumps blood around the body"],
                ["Lungs", "Help you breathe"],
              ],
              {
                caption: "Each body part has its own important job.",
              },
            ),
          },
          {
            heading: "Staying healthy",
            body: "Eat healthy food, exercise, get enough sleep and wash your hands to stay healthy.",
            figure: acctTable(
              ["Healthy habit", "Why it helps"],
              [
                [
                  "Eat healthy food",
                  "Gives your body energy and helps you grow",
                ],
                ["Exercise", "Makes muscles and bones strong"],
                ["Get enough sleep", "Lets your body rest and repair"],
                ["Wash your hands", "Stops germs from making you ill"],
              ],
              {
                caption: "Good habits keep your body healthy.",
              },
            ),
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "What does the heart do?",
          solution:
            "The heart pumps blood around the body to carry oxygen and nutrients.",
          figure: labeledFigure({
            width: 340,
            height: 220,
            shapes: [
              {
                t: "path",
                d: "M170 195 C 105 140 85 100 118 78 C 140 64 160 76 170 96 C 180 76 200 64 222 78 C 255 100 235 140 170 195 Z",
                fill: "url(#g-rose)",
                opacity: 0.85,
                stroke: "#be185d",
                strokeWidth: 2,
              },
              { t: "circle", cx: 150, cy: 105, r: 12, fill: "#fda4af" },
              { t: "circle", cx: 192, cy: 105, r: 12, fill: "#fda4af" },
            ],
            labels: [
              { text: "heart", at: [40, 40], target: [130, 90], anchor: "end" },
              {
                text: "pumps blood",
                at: [300, 40],
                target: [210, 90],
                anchor: "start",
              },
              {
                text: "around the body",
                at: [300, 190],
                target: [190, 160],
                anchor: "start",
              },
            ],
            caption:
              "The heart is a muscle that pumps blood all around the body.",
          }),
        },
      },
      questions: [
        {
          id: "cips-u1-s2-bd-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which organ pumps blood around the body?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The stomach" },
              { id: "b", text: "The heart" },
              { id: "c", text: "The lungs" },
              { id: "d", text: "The brain" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Heart",
                statement: "Pumps blood around the body.",
              },
            ],
            steps: [
              { reasoning: "The heart pumps blood.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "The heart",
          },
        },
        {
          id: "cips-u1-s2-bd-q2",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Name two ways to stay healthy.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Healthy habits",
                statement: "Eat well, exercise, sleep.",
              },
            ],
            steps: [
              {
                reasoning: "Eat healthy food and exercise.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Get enough sleep and wash hands.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "e.g. eat well, exercise",
          },
        },
        {
          id: "cips-u1-s2-bd-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "What do muscles help you do?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Muscles",
                statement: "Help the body move.",
              },
            ],
            steps: [
              {
                reasoning: "Muscles help you move your body.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "They work with bones to allow movement.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Move",
          },
        },
        {
          id: "cips-u1-s2-bd-q4",
          difficulty: "core",
          totalMarks: 3,
          stem: "Why is it important to wash your hands?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Hygiene",
                statement: "Washing removes germs.",
              },
            ],
            steps: [
              { reasoning: "Hands carry germs.", marks: 1, markCode: "B" },
              {
                reasoning: "Washing hands removes germs and prevents illness.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "It helps keep you and others healthy.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "To remove germs",
          },
        },
        {
          id: "cips-u1-s2-bd-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which organ helps you breathe?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The lungs" },
              { id: "b", text: "The heart" },
              { id: "c", text: "The stomach" },
              { id: "d", text: "The brain" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Lungs",
                statement: "Help you breathe.",
              },
            ],
            steps: [
              {
                reasoning: "The lungs help you breathe.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "The lungs",
          },
        },
        {
          id: "cips-u1-s2-bd-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does the skeleton do for the body?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It makes you grow hair" },
              { id: "b", text: "It helps you taste food" },
              { id: "c", text: "It gives the body shape and protects organs" },
              { id: "d", text: "It pumps blood" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Skeleton",
                statement: "Framework of bones supporting the body.",
              },
            ],
            steps: [
              {
                reasoning: "Skeleton gives shape and protects organs.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Gives shape and protects organs",
          },
        },
        {
          id: "cips-u1-s2-bd-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many healthy habits are listed below that you should do every day? Eating fruit, exercising, watching TV all day, washing hands.",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 3, unit: "habits" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Healthy habits",
                statement: "Eat well, exercise, sleep, wash hands.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Eating fruit, exercising and washing hands are healthy → 3.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "3",
          },
        },
        {
          id: "cips-u1-s2-bd-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "You check your pulse at rest and after running. It beats 70 times per minute at rest and 120 after running. How many more beats per minute after running?",
          figure: acctTable(
            ["When", "Pulse (beats per minute)"],
            [
              ["At rest", "70"],
              ["After running", "120"],
            ],
            {
              caption: "Pulse = how fast the heart beats.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 50, unit: "beats" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Body measurements",
                statement: "Subtract to find the difference.",
              },
            ],
            steps: [
              { reasoning: "$120 - 70 = 50$.", marks: 1, markCode: "M" },
              {
                reasoning: "Pulse is 50 beats faster after running.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "50",
          },
        },
        {
          id: "cips-u1-s2-bd-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which organ digests the food you eat?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The stomach" },
              { id: "b", text: "The lungs" },
              { id: "c", text: "The bones" },
              { id: "d", text: "The heart" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Stomach",
                statement: "Digests food.",
              },
            ],
            steps: [
              {
                reasoning: "The stomach digests food.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "The stomach",
          },
        },
        {
          id: "cips-u1-s2-bd-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Give two reasons why getting enough sleep is important.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Healthy habits",
                statement: "Sleep helps the body rest and grow.",
              },
            ],
            steps: [
              {
                reasoning: "Sleep lets the body rest and recover.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "It helps you grow and stay healthy.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Rest/recovery and growth",
          },
        },
        {
          id: "cips-u1-s2-bd-q11",
          difficulty: "core",
          totalMarks: 3,
          stem: "Explain what happens to food after you eat it, naming the organ that digests it and the organ that pumps nutrients around the body.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Digestion and circulation",
                statement: "Stomach digests; heart pumps blood.",
              },
            ],
            steps: [
              {
                reasoning: "Food goes to the stomach where it is digested.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Nutrients pass into the blood.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The heart pumps blood carrying nutrients and oxygen around the body.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Stomach digests; heart pumps nutrients around",
          },
        },
        {
          id: "cips-u1-s2-bd-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which habit helps keep germs away?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Touching your face" },
              { id: "b", text: "Eating with dirty hands" },
              { id: "c", text: "Washing hands with soap" },
              { id: "d", text: "Sharing towels" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Hygiene",
                statement: "Washing hands removes germs.",
              },
            ],
            steps: [
              {
                reasoning: "Washing hands with soap removes germs.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Washing hands with soap",
          },
        },
        {
          id: "cips-u1-s2-bd-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "In a class survey, 8 children exercise every day and 4 do not. What is the total number of children surveyed?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 12, unit: "children" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Healthy habits",
                statement: "Add groups for total.",
              },
            ],
            steps: [
              { reasoning: "$8 + 4 = 12$.", marks: 1, markCode: "M" },
              {
                reasoning: "Total surveyed = 12 children.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "12",
          },
        },
        {
          id: "cips-u1-s2-bd-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A friend says the skeleton is only there to make us look a certain way. Explain what else the skeleton does.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Skeleton",
                statement: "Supports body and protects organs.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The skeleton gives the body its shape and supports it.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "It protects organs like the heart, lungs and brain.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Muscles attach to bones to help the body move.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Supports body, protects organs, works with muscles",
          },
        },
        {
          id: "cips-u1-s2-bd-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "What do muscles work with to help you move?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nerves only" },
              { id: "b", text: "Hair" },
              { id: "c", text: "Skin" },
              { id: "d", text: "Bones" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Muscles",
                statement: "Work with bones to move the body.",
              },
            ],
            steps: [
              {
                reasoning: "Muscles work with bones to produce movement.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Bones",
          },
        },
        {
          id: "cips-u1-s2-bd-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "(a) Name four organs and state what each does. (b) What does the skeleton do? (c) What do muscles do? (d) Give four ways to stay healthy. (e) Why is washing hands important? (f) What happens to food after you eat it? (g) Why do you need enough sleep? (h) Describe how the heart helps the body.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Human body",
                statement: "Integrated Stage 2 body answer.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(a) e.g. heart pumps blood, lungs breathe, stomach digests, brain thinks.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(b) Gives shape, supports body, protects organs.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(c) Help the body move by working with bones.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(d) Eat healthy food, exercise, sleep well, wash hands.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(e) Removes germs and prevents illness.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(f) Digested in stomach; nutrients go into blood.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "(g) Lets body rest, recover and grow.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(h) Pumps blood carrying oxygen and nutrients around the body.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Organs and jobs, skeleton, muscles, healthy habits, hand washing, digestion, sleep, heart's role.",
          },
        },
      ],
    },
    {
      id: "cips-u1-s2-senses",
      title: "The five senses",
      skill: "Identify and use the five senses at Stage 2 level.",
      lesson: {
        sections: [
          {
            heading: "Five senses",
            body: "Sight uses eyes, hearing uses ears, smell uses the nose, taste uses the tongue, and touch uses skin.",
            figure: acctTable(
              ["Sense", "Organ", "Example"],
              [
                ["Sight", "Eyes", "Seeing a rainbow"],
                ["Hearing", "Ears", "Hearing a bell"],
                ["Smell", "Nose", "Smelling a flower"],
                ["Taste", "Tongue", "Tasting ice cream"],
                ["Touch", "Skin", "Feeling a hot cup"],
              ],
              {
                caption: "Each sense has its own organ.",
              },
            ),
          },
          {
            heading: "Using senses",
            body: "Your senses send information to your brain. You use them to learn about the world around you.",
            figure: processFigure(
              [
                {
                  title: "Sense organ",
                  subtitle:
                    "eyes, ears, nose, tongue or skin detects something",
                  icon: "circle-dot",
                },
                {
                  title: "Message to brain",
                  subtitle: "information is sent to the brain",
                  icon: "brain",
                },
                {
                  title: "We understand",
                  subtitle:
                    "the brain tells us what we saw, heard, smelt, tasted or felt",
                  icon: "check-circle",
                },
              ],
              {
                layout: "row",
                caption:
                  "Senses collect information; the brain makes sense of it.",
              },
            ),
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Which sense do you use to hear music?",
          solution: "Hearing — you use your ears to hear sounds.",
          figure: acctTable(
            ["What you do", "Sense used", "Organ"],
            [
              ["Hear music", "Hearing", "Ears"],
              ["See a rainbow", "Sight", "Eyes"],
              ["Smell a flower", "Smell", "Nose"],
              ["Taste ice cream", "Taste", "Tongue"],
              ["Feel a hot cup", "Touch", "Skin"],
            ],
            {
              caption: "Match each activity to the sense and organ that do it.",
            },
          ),
        },
      },
      questions: [
        {
          id: "cips-u1-s2-sn-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which sense do you use to smell a flower?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Smell" },
              { id: "b", text: "Touch" },
              { id: "c", text: "Sight" },
              { id: "d", text: "Taste" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Smell",
                statement: "Nose detects smells.",
              },
            ],
            steps: [
              {
                reasoning: "You use your nose (smell) to smell a flower.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Smell",
          },
        },
        {
          id: "cips-u1-s2-sn-q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Name the sense organ for taste.",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Skin" },
              { id: "b", text: "Eyes" },
              { id: "c", text: "Tongue" },
              { id: "d", text: "Ears" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Taste",
                statement: "Tongue detects tastes.",
              },
            ],
            steps: [
              {
                reasoning: "The tongue is the organ for taste.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Tongue",
          },
        },
        {
          id: "cips-u1-s2-sn-q3",
          difficulty: "core",
          totalMarks: 2,
          stem: "Which two senses do you use when eating an ice cream?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Senses",
                statement: "Identify relevant senses.",
              },
            ],
            steps: [
              {
                reasoning: "You use taste (tongue) to taste it.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "You use touch (skin) to feel cold.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Taste and touch",
          },
        },
        {
          id: "cips-u1-s2-sn-q4",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe a rainy day using two of your senses.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Senses",
                statement: "Use different senses in description.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Describes what you see or hear (rain, grey sky, sounds).",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "Describes another sense (cold air, smell of wet earth).",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Both descriptions are clear and accurate.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Two sensory descriptions",
          },
        },
        {
          id: "cips-u1-s2-sn-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which sense do you use to see a rainbow?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sight" },
              { id: "b", text: "Taste" },
              { id: "c", text: "Smell" },
              { id: "d", text: "Hearing" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Sight",
                statement: "Eyes detect what we see.",
              },
            ],
            steps: [
              {
                reasoning: "You use your eyes (sight) to see a rainbow.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Sight",
          },
        },
        {
          id: "cips-u1-s2-sn-q6",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which sense organ do you use to hear a bell?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Tongue" },
              { id: "b", text: "Ears" },
              { id: "c", text: "Eyes" },
              { id: "d", text: "Nose" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Hearing",
                statement: "Ears detect sounds.",
              },
            ],
            steps: [
              {
                reasoning: "You use your ears (hearing) to hear a bell.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "Ears",
          },
        },
        {
          id: "cips-u1-s2-sn-q7",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many senses do humans have?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 5, unit: "senses" }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Five senses",
                statement: "Sight, hearing, smell, taste, touch.",
              },
            ],
            steps: [
              { reasoning: "There are 5 senses.", marks: 1, markCode: "M" },
            ],
            finalAnswer: "5",
          },
        },
        {
          id: "cips-u1-s2-sn-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "In a test, children identify 4 smells correctly out of 6 trials. How many smells did they NOT identify correctly?",
          figure: acctTable(
            ["Smell test result", "Number"],
            [
              ["Total trials", "6"],
              ["Identified correctly", "4"],
            ],
            {
              caption: "Smell test results for the class.",
            },
          ),
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 2, unit: "smells" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Senses",
                statement: "Subtract correct from total.",
              },
            ],
            steps: [
              { reasoning: "$6 - 4 = 2$.", marks: 1, markCode: "M" },
              {
                reasoning: "They did not identify 2 smells.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "2",
          },
        },
        {
          id: "cips-u1-s2-sn-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which sense uses the skin?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Touch" },
              { id: "b", text: "Smell" },
              { id: "c", text: "Taste" },
              { id: "d", text: "Sight" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Touch",
                statement: "Skin detects touch.",
              },
            ],
            steps: [
              {
                reasoning: "Skin is the organ for touch.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Touch",
          },
        },
        {
          id: "cips-u1-s2-sn-q10",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Name the two senses you use when you eat a warm biscuit.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Senses",
                statement: "Identify relevant senses.",
              },
            ],
            steps: [
              {
                reasoning: "Taste (tongue) for flavour.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Touch (skin/mouth) for warmth.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Taste and touch",
          },
        },
        {
          id: "cips-u1-s2-sn-q11",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe a sunny beach day using two different senses. Say which sense you used for each description.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Senses",
                statement: "Use different senses in description.",
              },
            ],
            steps: [
              {
                reasoning:
                  "First description with sense named (e.g. sight: bright sun, blue sea).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Second description with sense named (e.g. hearing: waves, smell: sea air).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Both descriptions are accurate and clearly linked to senses.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Two sensory descriptions with senses named",
          },
        },
        {
          id: "cips-u1-s2-sn-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Your senses send information to which part of the body?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The lungs" },
              { id: "b", text: "The stomach" },
              { id: "c", text: "The brain" },
              { id: "d", text: "The heart" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Senses",
                statement: "Senses send information to the brain.",
              },
            ],
            steps: [
              {
                reasoning: "Senses send information to the brain.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "The brain",
          },
        },
        {
          id: "cips-u1-s2-sn-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A class test has 5 senses questions and each child answers 4 correctly. If there are 3 children, what is the total number of correct answers?",
          response: {
            type: "numeric",
            parts: [{ label: "a", answer: 12, unit: "answers" }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Senses",
                statement: "Multiply correct answers by children.",
              },
            ],
            steps: [
              { reasoning: "$4 \\times 3 = 12$.", marks: 1, markCode: "M" },
              {
                reasoning: "Total correct answers = 12.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "12",
          },
        },
        {
          id: "cips-u1-s2-sn-q14",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain how your senses help you learn about the world around you.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Senses",
                statement: "Senses send information to the brain.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Each sense detects something different (sight, sound, smell, taste, touch).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "This information goes to the brain.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The brain uses it to help you understand and learn about the world.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Senses gather information → brain learns about the world",
          },
        },
        {
          id: "cips-u1-s2-sn-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which sense would you use to tell if milk has gone off?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sight only" },
              { id: "b", text: "Smell and taste" },
              { id: "c", text: "Touch only" },
              { id: "d", text: "Hearing" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Senses",
                statement: "Smell and taste detect off food.",
              },
            ],
            steps: [
              {
                reasoning: "You smell and taste milk to check if it is off.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Smell and taste",
          },
        },
        {
          id: "cips-u1-s2-sn-q16",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "(a) Name the five senses and the organ used for each. (b) Which two senses do you use when eating an ice cream? (c) Describe a rainy day using two senses. (d) Which sense organ sends touch information? (e) What does the brain do with sense information? (f) Which sense tells you food is hot? (g) Give one example of using hearing to learn something. (h) Explain why we need more than one sense.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "The five senses",
                statement: "Integrated Stage 2 senses answer.",
              },
            ],
            steps: [
              {
                reasoning:
                  "(a) Sight-eyes, hearing-ears, smell-nose, taste-tongue, touch-skin.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "(b) Taste and touch.", marks: 1, markCode: "M" },
              {
                reasoning: "(c) Two accurate sensory descriptions.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "(d) Skin.", marks: 1, markCode: "M" },
              {
                reasoning: "(e) Brain processes it so we understand the world.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "(f) Touch (skin/mouth).", marks: 1, markCode: "M" },
              {
                reasoning: "(g) e.g. hearing a bell tells you it is time.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "(h) Each sense gives different information; together they give a fuller picture.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Senses and organs, ice cream senses, rainy day, skin, brain's role, heat sense, hearing example, why multiple senses.",
          },
        },
        {
          id: "cips-u1-s2-sn-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table shows three everyday situations and the sense used for each. One of the five senses is missing from the table. Name the missing sense and give one example of when you would use it.",
          figure: acctTable(
            ["Situation", "Sense used"],
            [
              ["Watching TV", "Sight"],
              ["Listening to music", "Hearing"],
              ["Eating an apple", "Taste and touch"],
            ],
            {
              caption: "Which of the five senses is not in this table?",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Five senses",
                statement: "Sight, hearing, smell, taste, touch.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The missing sense is smell — the nose is not used in any row.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning:
                  "A correct example, e.g. smelling a flower, cookies or rain.",
                marks: 1,
                markCode: "B",
              },
              {
                reasoning: "Explanation: the nose detects smells.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "Smell — e.g. smelling a flower (the nose detects smells)",
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "cips-u1-s2-body-notes",
      title: "Stage 2 body and senses — revision notes",
      summary: "Body systems, healthy habits, five senses.",
      sections: [
        {
          heading: "Body",
          body: "Skeleton supports, muscles move, heart pumps blood, lungs breathe. Wash hands and eat well to stay healthy.",
        },
        {
          heading: "Senses",
          body: "Sight-eyes, hearing-ears, smell-nose, taste-tongue, touch-skin.",
        },
      ],
    },
  ],
};

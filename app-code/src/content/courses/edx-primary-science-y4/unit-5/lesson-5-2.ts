import type { Lesson } from "../../../types.ts";
import { dataGraph, processFigure } from "../figures.ts";

export const lesson52: Lesson = {
  id: "edps4-u5-lesson-5-2",
  code: "5.2",
  title: "Circuits, Conductors and Insulators",
  goal: "I can circuits, Conductors and Insulators with confidence.",
  standards: [
    "Pearson Edexcel International Primary Curriculum: Forces, Electricity and Earth",
  ],
  vocabulary: [
    {
      term: "Fair test",
      definition: "An investigation where only one variable is changed.",
    },
    {
      term: "Independent variable",
      definition: "The thing you deliberately change in an investigation.",
    },
    {
      term: "Dependent variable",
      definition: "The thing you measure or observe as a result.",
    },
    {
      term: "Conclusion",
      definition: "What the results show, linked back to the question.",
    },
  ],
  concepts: [
    {
      id: "edps4-u5-lesson-5-2-c1",
      title: "Circuits, Conductors and Insulators — part 1",
      skill: "Apply circuits, conductors and insulators skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore circuits, conductors and insulators as part of forces, electricity and earth. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: processFigure([{"title":"In this lesson you will explore cir…","icon":"arrow-right"},{"title":"You will learn the key ideas, see w…","icon":"flask"}], { caption: "What you will learn" }),
          },
          {
            heading: "How to succeed",
            body: "Read each question carefully. For maths, show your working and give exact answers. For English, write in full sentences with accurate punctuation. For science and other subjects, use key vocabulary and explain your ideas clearly.",
            figure: processFigure([{"title":"Read each question carefully.","icon":"arrow-right"},{"title":"For maths, show your working and gi…","icon":"flask"},{"title":"For English, write in full sentence…","icon":"check-circle"},{"title":"For science and other subjects, use…","icon":"book-open"}], { caption: "How to succeed" }),
          },
        ],
        keyFormulas: [
          {
            name: "Key idea",
            statement:
              "Apply the main methods and facts for circuits, conductors and insulators.",
          },
        ],
      },
      questions: [
        {
          id: "edps4-u5-l2c1q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What do you measure in a fair test?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The dependent variable" },
              { id: "b", text: "The controlled variable" },
              { id: "c", text: "The hypothesis" },
              { id: "d", text: "The equipment" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Working scientifically",
                statement: "DV is measured.",
              },
            ],
            steps: [{ reasoning: "DV is measured.", marks: 1, markCode: "B" }],
            finalAnswer: "**(a)** The dependent variable",
          },
        },
        {
          id: "edps4-u5-l2c1q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is a habitat?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The natural home where an organism lives" },
              { id: "b", text: "A cage" },
              { id: "c", text: "A garden" },
              { id: "d", text: "A food type" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Living things",
                statement: "Habitat = natural home.",
              },
            ],
            steps: [
              { reasoning: "Habitat = natural home.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(a)** The natural home where an organism lives",
          },
        },
        {
          id: "edps4-u5-l2c1q3",
          difficulty: "core",
          totalMarks: 1,
          stem: "What does 'dissolve' mean?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Solid disappears into liquid" },
              { id: "b", text: "Solid melts" },
              { id: "c", text: "Liquid freezes" },
              { id: "d", text: "Gas escapes" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Materials",
                statement: "Dissolving = solid → solution.",
              },
            ],
            steps: [
              {
                reasoning: "Dissolving = solid → solution.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Solid disappears into liquid",
          },
        },
        {
          id: "edps4-u5-l2c1q4",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is friction?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A force that slows moving surfaces" },
              { id: "b", text: "A push" },
              { id: "c", text: "A pull" },
              { id: "d", text: "A magnet" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Physical processes",
                statement: "Friction opposes motion.",
              },
            ],
            steps: [
              {
                reasoning: "Friction opposes motion.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** A force that slows moving surfaces",
          },
        },
        {
          id: "edps4-u5-l2c1q5",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is weather?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Day-to-day conditions like rain and wind" },
              { id: "b", text: "The climate" },
              { id: "c", text: "The seasons" },
              { id: "d", text: "The temperature only" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Earth and space",
                statement: "Weather = short-term conditions.",
              },
            ],
            steps: [
              {
                reasoning: "Weather = short-term conditions.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Day-to-day conditions like rain and wind",
          },
        },
      ],
    },
    {
      id: "edps4-u5-lesson-5-2-c2",
      title: "Circuits, Conductors and Insulators — part 2",
      skill: "Apply circuits, conductors and insulators skills and knowledge.",
      lesson: {
        sections: [
          {
            heading: "What you will learn",
            body: "In this lesson you will explore circuits, conductors and insulators as part of forces, electricity and earth. You will learn the key ideas, see worked examples and then answer questions to check your understanding.",
            figure: processFigure([{"title":"In this lesson you will explore cir…","icon":"arrow-right"},{"title":"You will learn the key ideas, see w…","icon":"flask"}], { caption: "What you will learn" }),
          },
          {
            heading: "How to succeed",
            body: "Read each question carefully. For maths, show your working and give exact answers. For English, write in full sentences with accurate punctuation. For science and other subjects, use key vocabulary and explain your ideas clearly.",
            figure: processFigure([{"title":"Read each question carefully.","icon":"arrow-right"},{"title":"For maths, show your working and gi…","icon":"flask"},{"title":"For English, write in full sentence…","icon":"check-circle"},{"title":"For science and other subjects, use…","icon":"book-open"}], { caption: "How to succeed" }),
          },
        ],
        keyFormulas: [
          {
            name: "Key idea",
            statement:
              "Apply the main methods and facts for circuits, conductors and insulators.",
          },
        ],
      },
      questions: [
        {
          id: "edps4-u5-l2c2q1",
          difficulty: "core",
          totalMarks: 1,
          stem: "What is a habitat?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The natural home where an organism lives" },
              { id: "b", text: "A cage" },
              { id: "c", text: "A garden" },
              { id: "d", text: "A food type" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Living things",
                statement: "Habitat = natural home.",
              },
            ],
            steps: [
              { reasoning: "Habitat = natural home.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(a)** The natural home where an organism lives",
          },
        },
        {
          id: "edps4-u5-l2c2q2",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What does 'dissolve' mean?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Solid disappears into liquid" },
              { id: "b", text: "Solid melts" },
              { id: "c", text: "Liquid freezes" },
              { id: "d", text: "Gas escapes" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Materials",
                statement: "Dissolving = solid → solution.",
              },
            ],
            steps: [
              {
                reasoning: "Dissolving = solid → solution.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Solid disappears into liquid",
          },
        },
        {
          id: "edps4-u5-l2c2q3",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What is friction?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A force that slows moving surfaces" },
              { id: "b", text: "A push" },
              { id: "c", text: "A pull" },
              { id: "d", text: "A magnet" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Physical processes",
                statement: "Friction opposes motion.",
              },
            ],
            steps: [
              {
                reasoning: "Friction opposes motion.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** A force that slows moving surfaces",
          },
        },
        {
          id: "edps4-u5-l2c2q4",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What causes day and night?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Earth spinning on its axis" },
              { id: "b", text: "The Sun moving" },
              { id: "c", text: "Clouds covering" },
              { id: "d", text: "The Moon blocking" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Earth and space",
                statement: "Rotation causes day/night.",
              },
            ],
            steps: [
              {
                reasoning: "Rotation causes day/night.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Earth spinning on its axis",
          },
        },
        {
          id: "edps4-u5-l2c2q5",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "In a fair test, what do you change?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Only the independent variable" },
              { id: "b", text: "Everything" },
              { id: "c", text: "Nothing" },
              { id: "d", text: "Two variables at once" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Working scientifically",
                statement: "One variable only.",
              },
            ],
            steps: [
              { reasoning: "One variable only.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "**(a)** Only the independent variable",
          },
        },
        {
          id: "edx-primary-science-y4-lesson-5-2-q-q1",
          difficulty: "core",
          totalMarks: 4,
          stem: "The figure shows a line graph of readings recorded in five trials. Describe the overall trend in the data and suggest one reason that could explain it.",
          figure: dataGraph(
            [[1, 2], [2, 4], [3, 5], [4, 7], [5, 9]],
            {
              x: [0, 6],
              y: [0, 10],
              label: "readings",
              caption: "Circuits, Conductors and Insulators — trial measurements.",
            },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Reading a line graph",
                statement: "A line graph shows how a measured quantity changes; describe the overall trend before interpreting what it means.",
              },
            ],
            steps: [
              { reasoning: "Reads individual values from the graph correctly (e.g. about 2 at trial 1 and 9 at trial 5)", marks: 1, markCode: "B" },
              { reasoning: "Identifies the overall upward trend across the five trials", marks: 1, markCode: "B" },
              { reasoning: "Describes the pattern precisely as an increase/steady rise rather than listing every point", marks: 1, markCode: "B" },
              { reasoning: "Suggests a plausible explanation that links to the increasing pattern", marks: 1, markCode: "R" },
            ],
            finalAnswer: "The readings rise steadily from about 2 to 9 across the five trials, so the measured quantity increases over the trials.",
            commonErrors: [
              "Listing each point instead of describing the overall trend.",
              "Suggesting an explanation that is not linked to the increasing pattern.",
            ],
            examinerNote: "B marks for reading the trend; R mark for a plausible linked explanation.",
          },
        },
      ],
    },
  ],
};

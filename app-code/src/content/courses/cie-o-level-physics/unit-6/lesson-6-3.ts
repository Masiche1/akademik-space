import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  barMagnetFigure,
  electromagnetFigure,
  generatorFigure,
  motorEffectFigure,
  transformerFigure,
} from "../figures.ts";

export const lessonp63: Lesson = {
  id: "olphys-u6-lesson-6-3",
  code: "6-3",
  title: "Magnetism and Electromagnetism",
  goal: "I CAN describe magnetic fields, electromagnets and electromagnetic induction.",
  standards: ["5054 6.3"],
  vocabulary: [
    {
      term: "Magnetic field",
      definition: "Region around magnet where force acts on other magnets.",
    },
    {
      term: "Field lines",
      definition: "Lines showing field direction — emerge N, enter S.",
    },
    {
      term: "Electromagnet",
      definition: "Magnet made by current through coil.",
    },
    { term: "Solenoid", definition: "Coil of wire producing uniform field." },
    {
      term: "Fleming's left-hand rule",
      definition:
        "Motor effect: First finger Field, seCond Current, Thumb Motion.",
    },
    {
      term: "Fleming's right-hand rule",
      definition:
        "Generator: First finger Field, thuMb Motion, Center Current.",
    },
    {
      term: "Electromagnetic induction",
      definition: "EMF induced by changing magnetic field.",
    },
    {
      term: "Transformer",
      definition: "Device changing AC voltage using induction.",
    },
  ],
  concepts: [
    {
      id: "olphys-u6-magnetic-fields",
      title: "Magnetic fields and electromagnets",
      skill: "Describe magnetic fields, electromagnets and motor effect.",
      lesson: {
        sections: [
          {
            heading: "Magnetic fields",
            figure: barMagnetFigure({
              caption: "Magnetic field direction and poles.",
            }),
            body: "Field lines emerge from north pole, enter south.\n\n- Like poles repel, unlike attract\n- Field strongest at poles\n- Earth has magnetic field — compass needle aligns",
          },
          {
            heading: "Electromagnets",
            figure: electromagnetFigure({
              caption:
                "Electromagnet strength depends on current, turns and core.",
            }),
            body: "Current through coil → magnetic field.\n\n- Stronger: more turns, more current, iron core\n- Solenoid: uniform field inside\n- Used in: cranes, relays, doorbells, MRI",
          },
          {
            heading: "Motor effect",
            figure: motorEffectFigure({
              caption:
                "Force on a current-carrying conductor in a magnetic field.",
            }),
            body: "Current-carrying wire in magnetic field experiences force.\n\n**Fleming's left-hand rule**: First finger=Field, seCond finger=Current, Thumb=Motion (force).\n\nUsed in electric motors.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          figure: electromagnetFigure({
            caption: "Strengthening an electromagnet.",
          }),
          problem: "How to make an electromagnet stronger?",
          solution:
            "Increase current, add more coil turns, or insert iron core.",
        },
      },
      questions: [
        {
          id: "olphys-u6-magnetic-fields-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What happens between like magnetic poles?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Nothing" },
              { id: "b", text: "Merge" },
              { id: "c", text: "Repel" },
              { id: "d", text: "Attract" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Magnetism",
                statement: "Like repel.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{like repel}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Repel",
            commonErrors: ["Confusing with unlike poles."],
          },
        },
        {
          id: "olphys-u6-magnetic-fields-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two ways to strengthen an electromagnet.",
          figure: electromagnetFigure({
            caption: "Increasing electromagnet strength.",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Electromagnet",
                statement: "More current/turns/core.",
              },
            ],
            steps: [
              { reasoning: "Any two valid.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Increase current, increase number of coil turns, or add iron core.",
            commonErrors: ["Only one factor."],
          },
        },
        {
          id: "olphys-u6-magnetic-fields-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain Fleming's left-hand rule for motor effect.",
          figure: motorEffectFigure({ caption: "Fleming's left-hand rule." }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Fleming",
                statement: "First=Field, seCond=Current, Thumb=Motion.",
              },
            ],
            steps: [
              { reasoning: "First finger=Field.", marks: 1, markCode: "M" },
              { reasoning: "seCond=Current.", marks: 1, markCode: "M" },
              { reasoning: "Thumb=Motion/force.", marks: 1, markCode: "M" },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "First finger points in Field direction, seCond finger in Current direction — Thumb shows Motion/force direction.",
            commonErrors: ["Confusing with right-hand rule."],
          },
        },
        {
          id: "olphys-u6-magnetic-fields-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Describe magnetism and electromagnets.",
          parts: [
            { label: "a", prompt: "Magnetic field properties.", marks: 3 },
            { label: "b", prompt: "Electromagnet construction.", marks: 3 },
            { label: "c", prompt: "Motor effect and use.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Magnetism",
                statement:
                  "Field lines; electromagnet=current+coil; motor effect.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Field lines N→S.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Like repel unlike attract.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Current through coil.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Iron core optional.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Strengthening factors.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Force on current wire.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Fleming's rule.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Electric motors.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) field N→S (b) coil+current+core (c) motor effect",
            commonErrors: ["In (c) wrong hand rule."],
          },
        },
        {
          id: "olphys-u6-magnetic-fields-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Unlike magnetic poles...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "repel each other" },
              { id: "b", text: "have no effect on each other" },
              { id: "c", text: "cancel each other out" },
              { id: "d", text: "attract each other" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Magnetism",
                statement: "Unlike poles attract.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{unlike attract}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Attract each other",
            commonErrors: ["Swapping with like poles."],
          },
        },
        {
          id: "olphys-u6-magnetic-fields-q6",
          difficulty: "core",
          totalMarks: 1,
          stem: "The magnetic field of a bar magnet is strongest...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "at the poles" },
              { id: "b", text: "in the middle of the magnet" },
              { id: "c", text: "at the equator" },
              { id: "d", text: "far from the magnet" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Magnetic field",
                statement: "Field strongest at poles.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{strongest at poles}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** At the poles",
            commonErrors: [
              "Thinking the field is uniform around a bar magnet.",
            ],
          },
        },
        {
          id: "olphys-u6-magnetic-fields-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "The magnetic field inside a solenoid is...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "zero everywhere" },
              { id: "b", text: "uniform (same strength and direction)" },
              { id: "c", text: "circular around each turn" },
              { id: "d", text: "strongest at the ends only" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Solenoid",
                statement: "Uniform field inside.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{uniform inside solenoid}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Uniform (same strength and direction)",
            commonErrors: ["Describing the field outside rather than inside."],
          },
        },
        {
          id: "olphys-u6-magnetic-fields-q8",
          difficulty: "core",
          totalMarks: 1,
          stem: "The Earth's magnetic field causes a compass needle to point...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "toward magnetic north" },
              { id: "b", text: "toward the equator" },
              { id: "c", text: "in a random direction" },
              { id: "d", text: "straight up" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "application",
                name: "Earth's field",
                statement:
                  "Needle aligns with Earth's magnetic field → points north.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{points to magnetic north}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Toward magnetic north",
            commonErrors: ["Confusing geographic and magnetic north."],
          },
        },
        {
          id: "olphys-u6-magnetic-fields-q9",
          difficulty: "core",
          totalMarks: 2,
          stem: "State two uses of electromagnets.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "application",
                name: "Electromagnet uses",
                statement: "Cranes, relays, doorbells, motors, MRI.",
              },
            ],
            steps: [
              { reasoning: "Any two valid uses.", marks: 1, markCode: "M" },
              {
                reasoning: "Complete with second use.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Scrap-yard cranes, relays, doorbells, electric motors or MRI scanners.",
            commonErrors: ["Giving only one use."],
          },
        },
        {
          id: "olphys-u6-magnetic-fields-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain the motor effect and how Fleming's left-hand rule is used.",
          parts: [
            { label: "a", prompt: "State what the motor effect is.", marks: 2 },
            {
              label: "b",
              prompt:
                "Describe how Fleming's left-hand rule predicts the force direction.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Motor effect",
                statement:
                  "Force on current-carrying conductor in magnetic field; Fleming's left-hand rule.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "A current-carrying wire in a magnetic field experiences a force.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Force depends on current direction and field direction.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "First finger = Field, seCond finger = Current.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Thumb then shows the direction of the force/motion.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) force on wire carrying current in magnetic field (b) First=Field, seCond=Current, Thumb=force",
            commonErrors: [
              "Using the right-hand rule — that is for generators/induction.",
            ],
          },
        },
        {
          id: "olphys-u6-magnetic-fields-q11",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why an electromagnet is described as a temporary magnet.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Electromagnet",
                statement: "Magnetism exists only while current flows.",
              },
            ],
            steps: [
              {
                reasoning: "Magnetic field is produced by current in the coil.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "When current stops, the field disappears.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Unlike a permanent magnet which stays magnetised.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "An electromagnet only produces a magnetic field while current flows — switch off the current and it loses its magnetism.",
            commonErrors: [
              "Saying the iron core stays magnetised permanently.",
            ],
          },
        },
        {
          id: "olphys-u6-magnetic-fields-q12",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A bar magnet is cut exactly in half through its centre. How many magnetic poles do the two pieces have altogether?",
          response: {
            type: "numeric",
            parts: [{ label: "total poles", answer: 4, unit: "poles" }],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Magnetic poles",
                statement: "Each magnet piece has a north and a south pole.",
              },
            ],
            steps: [
              {
                reasoning: "Each half is itself a magnet with 2 poles.",
                working: "2 \\text{ pieces} \\times 2 \\text{ poles}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total = 4 poles.",
                working: "= 4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4",
            commonErrors: ["Answering 2 — each piece still has two poles."],
          },
        },
        {
          id: "olphys-u6-magnetic-fields-q13",
          difficulty: "core",
          totalMarks: 1,
          stem: "Fleming's left-hand rule is used to find...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the strength of Earth's magnetic field" },
              {
                id: "b",
                text: "the direction of force on a current-carrying conductor",
              },
              {
                id: "c",
                text: "the direction of induced current in a generator",
              },
              { id: "d", text: "the number of turns needed in a transformer" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Fleming's rules",
                statement: "Left hand = motor effect; right hand = induction.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{left hand} = \\text{force/motion}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** The direction of force on a current-carrying conductor",
            commonErrors: ["Confusing with Fleming's right-hand rule."],
          },
        },
        {
          id: "olphys-u6-magnetic-fields-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "State what is meant by a solenoid and describe the field inside it.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Solenoid",
                statement:
                  "Coil of wire; uniform field inside like a bar magnet.",
              },
            ],
            steps: [
              {
                reasoning:
                  "A solenoid is a coil of insulated wire carrying current.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Field inside is uniform, like inside a bar magnet.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "A solenoid is a current-carrying coil producing a uniform magnetic field inside, similar to a bar magnet.",
            commonErrors: ["Describing field outside rather than inside."],
          },
        },
        {
          id: "olphys-u6-magnetic-fields-q15",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "An electromagnet has 120 turns on its coil. A student winds a second coil with 1.5 times as many turns to increase its strength. Calculate the number of turns on the second coil.",
          response: {
            type: "numeric",
            parts: [{ label: "turns", answer: 180, unit: "turns" }],
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Electromagnet",
                statement: "More turns → stronger field.",
              },
            ],
            steps: [
              {
                reasoning: "180 = 1.5 × 120.",
                working: "1.5 \\times 120",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 180 turns.",
                working: "= 180 \\text{ turns}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "180 turns",
            commonErrors: ["Adding 1.5 turns instead of multiplying."],
          },
        },
        {
          id: "olphys-u6-magnetic-fields-q16",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which material is most suitable for the core of an electromagnet?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Aluminium" },
              { id: "b", text: "Plastic" },
              { id: "c", text: "Copper" },
              { id: "d", text: "Soft iron" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Core",
                statement: "Soft iron concentrates and strengthens the field.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{soft iron core}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Soft iron",
            commonErrors: [
              "Choosing copper/aluminium — they are not magnetic.",
            ],
          },
        },
      ],
    },
    {
      id: "olphys-u6-induction",
      title: "Electromagnetic induction",
      skill: "Explain induction and transformers.",
      lesson: {
        sections: [
          {
            heading: "Induction",
            figure: generatorFigure({
              caption: "Electromagnetic induction produces an e.m.f.",
            }),
            body: "Changing magnetic field induces EMF in coil.\n\n- Faraday: relative motion or changing current\n- Lenz: induced current opposes change\n- EMF only when flux **changes**",
          },
          {
            heading: "Generator",
            figure: generatorFigure({
              caption:
                "A generator converts kinetic energy to electrical energy.",
            }),
            body: "Coil rotating in magnetic field → AC output.\n\nFleming's right-hand rule: First=Field, thuMb=Motion, Center=Current.",
          },
          {
            heading: "Transformer",
            figure: transformerFigure({
              caption: "Transformer steps voltage up or down.",
            }),
            body: "Changes AC voltage. Vp/Vs = Np/Ns.\n\n- Step-up: more secondary turns → higher V\n- Step-down: fewer turns → lower V\n- Power conserved (ideal): VpIp = VsIs",
          },
        ],
        keyFormulas: [
          {
            name: "Transformer",
            statement: "$\\dfrac{V_p}{V_s} = \\dfrac{N_p}{N_s}$",
          },
        ],
        workedExample: {
          figure: transformerFigure({ caption: "Step-down transformer." }),
          problem:
            "Transformer: primary 1000 turns at 230V, secondary 100 turns. Secondary voltage?",
          solution: "Vs = 230 × (100/1000) = 23 V (step-down).",
        },
      },
      questions: [
        {
          id: "olphys-u6-induction-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "When is EMF induced in a coil?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "No field" },
              { id: "b", text: "DC current" },
              { id: "c", text: "Constant field" },
              { id: "d", text: "Changing magnetic field" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Induction",
                statement: "Changing flux induces EMF.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\Delta B \\to EMF",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Changing magnetic field",
            commonErrors: ["Static field induces nothing."],
          },
        },
        {
          id: "olphys-u6-induction-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "What does a step-up transformer do?",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Transformer",
                statement: "Increases voltage.",
              },
            ],
            steps: [
              {
                reasoning: "More secondary turns→higher V.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Increases voltage — secondary has more turns than primary.",
            commonErrors: ["Reversed step-up/step-down."],
          },
        },
        {
          id: "olphys-u6-induction-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A transformer has 500 primary turns, 2000 secondary turns, primary voltage 240V. Find secondary voltage.",
          figure: transformerFigure({ caption: "Np=500, Ns=2000, Vp=240 V." }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Transformer",
                statement: "Vs = Vp × Ns/Np.",
              },
            ],
            steps: [
              { reasoning: "Vs = 240 × 2000/500.", marks: 1, markCode: "M" },
              { reasoning: "= 240 × 4 = 960 V.", marks: 1, markCode: "M" },
              { reasoning: "Correct.", marks: 1, markCode: "A" },
              { reasoning: "Unit V.", marks: 1, markCode: "B" },
            ],
            finalAnswer: "960 V",
            commonErrors: ["Inverting turn ratio."],
          },
        },
        {
          id: "olphys-u6-induction-q4",
          difficulty: "challenge",
          totalMarks: 9,
          stem: "Explain electromagnetic induction and transformers.",
          parts: [
            { label: "a", prompt: "When is EMF induced?", marks: 3 },
            { label: "b", prompt: "Describe generator.", marks: 3 },
            { label: "c", prompt: "Transformer principle.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Induction",
                statement: "Changing flux→EMF; transformer Vp/Vs=Np/Ns.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Changing magnetic field.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "EMF proportional to rate.",
                marks: 1,
                markCode: "M",
              },
              { part: "a", reasoning: "Complete.", marks: 1, markCode: "A" },
              {
                part: "b",
                reasoning: "Coil rotates in field.",
                marks: 1,
                markCode: "M",
              },
              { part: "b", reasoning: "AC output.", marks: 1, markCode: "M" },
              { part: "b", reasoning: "Complete.", marks: 1, markCode: "A" },
              { part: "c", reasoning: "Vp/Vs=Np/Ns.", marks: 1, markCode: "M" },
              {
                part: "c",
                reasoning: "Step-up/down.",
                marks: 1,
                markCode: "M",
              },
              { part: "c", reasoning: "Complete.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "(a) changing flux (b) rotating coil→AC (c) V∝N",
            commonErrors: ["In (c) wrong ratio direction."],
          },
        },
        {
          id: "olphys-u6-induction-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An e.m.f. is induced in a coil only when...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "the magnetic flux through it is changing" },
              { id: "b", text: "there is no magnetic field" },
              { id: "c", text: "a d.c. current flows in it" },
              { id: "d", text: "the magnetic field through it is constant" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Induction",
                statement: "Changing flux → induced e.m.f.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\Delta \\Phi \\rightarrow EMF",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** The magnetic flux through it is changing",
            commonErrors: ["Thinking a steady field induces current."],
          },
        },
        {
          id: "olphys-u6-induction-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A transformer has 400 turns on the primary coil and 100 turns on the secondary coil. The primary voltage is 200 V. Calculate the secondary voltage. ($V_p/V_s = N_p/N_s$)",
          response: {
            type: "numeric",
            parts: [{ label: "secondary voltage", answer: 50, unit: "V" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Transformer",
                statement: "Vs = Vp × Ns/Np.",
              },
            ],
            steps: [
              {
                reasoning: "Vs = 200 × 100/400.",
                working: "V_s = 200 \\times \\frac{100}{400}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 50 V.",
                working: "V_s = 50 \\text{ V}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "50 V",
            commonErrors: ["Inverting the turns ratio."],
          },
        },
        {
          id: "olphys-u6-induction-q7",
          difficulty: "core",
          totalMarks: 1,
          stem: "Lenz's law states that the induced current...",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "opposes the change producing it" },
              { id: "b", text: "depends only on the number of turns" },
              { id: "c", text: "is always zero" },
              { id: "d", text: "flows in the direction of the changing field" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Lenz's law",
                statement: "Induced current opposes the change causing it.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "\\text{opposes change}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Opposes the change producing it",
            commonErrors: ["Saying induced current aids the change."],
          },
        },
        {
          id: "olphys-u6-induction-q8",
          difficulty: "core",
          totalMarks: 2,
          stem: "State Fleming's right-hand rule for electromagnetic induction.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Fleming's right hand",
                statement: "First finger Field, thuMb Motion, Centre Current.",
              },
            ],
            steps: [
              {
                reasoning: "First finger = Field direction.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Thumb = Motion, Centre finger = induced Current.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "First finger points in the Field direction, thumb in the Motion direction — the centre finger gives the induced Current direction.",
            commonErrors: ["Confusing with left-hand rule (motor effect)."],
          },
        },
        {
          id: "olphys-u6-induction-q9",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "An ideal transformer steps a 230 V supply down to 23 V. The primary current is 0.5 A. Calculate the secondary current. (For an ideal transformer, $V_pI_p = V_sI_s$)",
          response: {
            type: "numeric",
            parts: [{ label: "secondary current", answer: 5, unit: "A" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Power conservation",
                statement: "VpIp = VsIs.",
              },
            ],
            steps: [
              {
                reasoning: "Input power = 230 × 0.5 = 115 W.",
                working: "P_{in} = 230 \\times 0.5 = 115 \\text{ W}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Is = Pin/Vs = 115/23.",
                working: "I_s = \\frac{115}{23}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Is = 5 A — step-down gives higher current.",
                working: "I_s = 5 \\text{ A}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5 A",
            commonErrors: [
              "Expecting current to decrease in a step-down — it increases.",
            ],
          },
        },
        {
          id: "olphys-u6-induction-q10",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why a simple a.c. generator produces alternating current rather than direct current.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Generator",
                statement:
                  "Rotation reverses flux direction each half turn → current reverses.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The coil rotates continuously in the magnetic field.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The direction of flux change reverses every half turn.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The induced current therefore reverses direction periodically.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "A continuously reversing current is a.c.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "As the coil rotates, the direction of the changing flux reverses each half turn, so the induced current alternates — producing a.c.",
            commonErrors: [
              "Saying the generator 'stores' d.c. and converts it.",
            ],
          },
        },
        {
          id: "olphys-u6-induction-q11",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "A transformer has 2000 turns on the primary coil and 500 turns on the secondary coil. The primary voltage is 240 V. Calculate the secondary voltage.",
          response: {
            type: "numeric",
            parts: [{ label: "secondary voltage", answer: 60, unit: "V" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Transformer",
                statement: "Vs = Vp × Ns/Np.",
              },
            ],
            steps: [
              {
                reasoning: "Vs = 240 × 500/2000.",
                working: "V_s = 240 \\times \\frac{500}{2000}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 60 V — step-down.",
                working: "V_s = 60 \\text{ V}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "60 V",
            commonErrors: ["Using Ns/Np backwards."],
          },
        },
        {
          id: "olphys-u6-induction-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which change would produce the largest induced e.m.f. in a coil moved through a magnetic field?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Turning the coil parallel to the field" },
              { id: "b", text: "Moving the coil slowly" },
              { id: "c", text: "Moving the coil faster" },
              { id: "d", text: "Using a weaker magnet" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Induction",
                statement: "Faster change of flux → larger e.m.f.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working:
                  "\\text{faster motion} \\Rightarrow \\text{larger EMF}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Moving the coil faster",
            commonErrors: ["Thinking slower motion gives more time to induce."],
          },
        },
        {
          id: "olphys-u6-induction-q13",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain why transformers can only operate with alternating current, not direct current.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Induction",
                statement:
                  "Transformer needs changing flux — a.c. supplies it, d.c. does not.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Voltage is induced only when magnetic flux changes.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "D.c. produces a steady primary current and steady flux.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "With no flux change, no e.m.f. is induced in the secondary.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "D.c. gives a steady magnetic flux so nothing is induced in the secondary — only a.c. works.",
            commonErrors: [
              "Saying transformers 'prefer' a.c. rather than requiring it.",
            ],
          },
        },
        {
          id: "olphys-u6-induction-q14",
          difficulty: "core",
          totalMarks: 2,
          stem: "A step-down transformer has 1150 turns on the primary coil and produces 12 V from a 230 V supply. Calculate the number of turns on the secondary coil.",
          response: {
            type: "numeric",
            parts: [{ label: "secondary turns", answer: 60, unit: "turns" }],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Transformer",
                statement: "Ns = Np × Vs/Vp.",
              },
            ],
            steps: [
              {
                reasoning: "Ns = 1150 × 12/230.",
                working: "N_s = 1150 \\times \\frac{12}{230}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "= 60 turns.",
                working: "N_s = 60 \\text{ turns}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "60 turns",
            commonErrors: ["Multiplying by Vp/Vs instead of Vs/Vp."],
          },
        },
        {
          id: "olphys-u6-induction-q15",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "For an ideal transformer, which statement is correct?",
          figure: transformerFigure({
            caption: "Ideal transformer voltage-turns relation.",
          }),
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Power is conserved: $V_pI_p = V_sI_s$" },
              { id: "b", text: "Turns ratio has no effect on voltage" },
              { id: "c", text: "Input power is greater than output power" },
              { id: "d", text: "Output current is always smaller" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Ideal transformer",
                statement: "VpIp = VsIs — power conserved.",
              },
            ],
            steps: [
              {
                reasoning: "Recall.",
                working: "V_p I_p = V_s I_s",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Power is conserved: $V_pI_p = V_sI_s$",
            commonErrors: ["Thinking a transformer creates energy."],
          },
        },
        {
          id: "olphys-u6-induction-q16",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "Explain, using Lenz's law, why the induced current in a coil opposes the motion that produces it.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "law",
                name: "Lenz's law",
                statement: "Induced effects oppose the change producing them.",
              },
            ],
            steps: [
              {
                reasoning: "Moving a magnet into a coil changes the flux.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "An e.m.f. is induced, driving a current.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "By Lenz's law the induced current creates a field opposing the change — e.g. repels the approaching magnet, making further motion harder.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "The induced current produces its own field that opposes the change in flux, so it resists the motion causing it (energy conservation).",
            commonErrors: [
              "Saying Lenz's law is about heating — it is about opposition to change.",
            ],
          },
        },
        {
          id: "cieolp-u6-induction-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The table gives the transformer data. (a) State whether it is step-up or step-down. (b) Calculate the secondary voltage. (c) Explain why the primary current increases when the secondary current increases.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Primary turns", "200"],
              ["Secondary turns", "800"],
              ["Primary voltage", "230 V"],
            ],
            { title: "Transformer data", caption: "Ideal transformer." },
          ),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Transformer",
                statement:
                  "$\\frac{V_s}{V_p}=\\frac{N_s}{N_p}$; power is conserved.",
              },
            ],
            steps: [
              {
                reasoning: "Secondary has more turns, so step-up.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Calculate Vs.",
                working: "V_s = 230 \\times \\frac{800}{200} = 920\\ \\text{V}",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Explain power conservation: higher output current requires higher input current.",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "(a) step-up (b) $920$ V (c) power conserved",
            commonErrors: ["Inverting the turns ratio."],
          },
        },
      ],
    },
  ],
  notes: [
    {
      id: "olphys-u6-magnetic-fields-notes",
      title: "Magnetism and electromagnetism — revision notes",
      summary: "Fields, electromagnets, motor effect, induction, transformers.",
      sections: [
        {
          heading: "Key facts",
          body: "Field lines N→S. Like repel. Electromagnet=coil+current. Left-hand=motor; right-hand=generator. Transformer: V∝N.",
        },
        {
          heading: "Exam technique",
          body: "- EMF only when flux changes.\n- Step-up: Ns>Np.\n- AC needed for transformers.",
        },
      ],
    },
  ],
};

import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  processFigure,
} from "../figures.ts";

export const lesson21: Lesson = {
  id: "mypb5-u2-lesson-2-1",
  code: "2-1",
  title: "The Nervous and Endocrine Systems",
  goal: "I CAN describe how neurons transmit impulses, explain reflex arcs, and compare nervous and hormonal coordination.",
  standards: [
    "Key concept: Systems",
    "MYP Sciences: Living things",
    "Criterion A: Knowing and understanding",
  ],
  vocabulary: [
    {
      term: "Neuron",
      definition:
        "Specialised cell transmitting electrical impulses; consists of cell body, dendrites and axon.",
    },
    {
      term: "Synapse",
      definition:
        "Junction between neurons where neurotransmitters carry the impulse across a small gap.",
    },
    {
      term: "Action potential",
      definition:
        "Electrical impulse along a neuron caused by rapid ion movement across the membrane.",
    },
    {
      term: "Reflex arc",
      definition:
        "Automatic response pathway: receptor → sensory neuron → spinal cord → motor neuron → effector.",
    },
    {
      term: "Hormone",
      definition:
        "Chemical messenger produced by an endocrine gland, transported in blood to target organs.",
    },
    {
      term: "Negative feedback",
      definition:
        "Control mechanism where the output of a process reduces the stimulus, maintaining homeostasis.",
    },
  ],
  concepts: [
    {
      id: "mypb5-u2-nervous-system",
      title: "Neurons, synapses and reflexes",
      skill:
        "Describe impulse transmission across neurons and synapses, and trace the reflex arc pathway.",
      lesson: {
        sections: [
          {
            heading: "The neurone and impulse",
            figure: processFigure(
              [
                { title: "Receptor", subtitle: "Detects the stimulus", icon: "circle-dot" },
                { title: "Sensory neurone", subtitle: "Carries impulse to the CNS", icon: "arrow-right" },
                { title: "CNS", subtitle: "Spinal cord / brain processes it", icon: "brain" },
                { title: "Motor neurone", subtitle: "Carries impulse to effector", icon: "arrow-right" },
                { title: "Effector", subtitle: "Muscle or gland responds", icon: "zap" },
              ],
              { caption: "The nerve impulse pathway" },
            ),
            body: "A **sensory neurone** carries impulses from receptors to the CNS; a **motor neurone** carries them from the CNS to effectors; **relay neurones** connect them in the spinal cord. An impulse is a wave of **action potentials** along the axon, triggered when a stimulus depolarises the membrane past threshold. **Myelin** insulates the axon and speeds transmission by saltatory conduction.",
          },
          {
            heading: "Synaptic transmission",
            figure: processFigure(
              [
                { title: "Impulse arrives", subtitle: "Action potential reaches the terminal", icon: "zap" },
                { title: "Release", subtitle: "Neurotransmitter diffuses across the gap", icon: "droplets" },
                { title: "Bind", subtitle: "Receptors on next neurone trigger a new impulse", icon: "check-circle" },
                { title: "Reset", subtitle: "Transmitter is broken down or reabsorbed", icon: "repeat" },
              ],
              { caption: "Transmission across a synapse" },
            ),
            body: "At the **synapse**, the impulse triggers release of **neurotransmitters** (e.g. acetylcholine) into the gap. The transmitter binds to receptors on the next neurone, generating a new impulse. The transmitter is then broken down or reabsorbed, allowing the synapse to reset — transmission is one-way.",
          },
          {
            heading: "Reflex arcs and the brain",
            figure: processFigure(
              [
                { title: "Receptor", subtitle: "Skin detects heat or pain", icon: "circle-dot" },
                { title: "Sensory neurone", subtitle: "Impulse to spinal cord", icon: "arrow-right" },
                { title: "Relay neurone", subtitle: "Synapse in the spinal cord", icon: "network" },
                { title: "Motor neurone", subtitle: "Impulse to the muscle", icon: "arrow-right" },
                { title: "Effector", subtitle: "Muscle contracts — hand withdrawn", icon: "zap" },
              ],
              { caption: "A reflex arc bypasses the brain for speed" },
            ),
            body: "A **reflex arc** bypasses the brain for speed: receptor → sensory neurone → relay neurone in spinal cord → motor neurone → effector (muscle/gland). The brain receives the information afterwards. The **cerebrum** controls conscious thought, the **cerebellum** coordinates movement and balance, and the **medulla** controls involuntary functions such as breathing.",
          },
        ],
        keyFormulas: [
          {
            name: "Impulse pathway",
            statement:
              "Receptor → sensory neurone → CNS → motor neurone → effector",
          },
          {
            name: "Synapse",
            statement:
              "Neurotransmitter released → binds receptors → new impulse",
          },
          {
            name: "Brain regions",
            statement:
              "Cerebrum = thought; cerebellum = coordination; medulla = involuntary control",
          },
        ],
        workedExample: {
          figure: processFigure(
            [
              { title: "Heat receptor", subtitle: "Skin detects the hot pan", icon: "circle-dot" },
              { title: "Sensory neurone", subtitle: "Impulse enters the spinal cord", icon: "arrow-right" },
              { title: "Relay neurone", subtitle: "Synapse in the cord", icon: "network" },
              { title: "Motor neurone", subtitle: "Impulse to the biceps", icon: "arrow-right" },
              { title: "Muscle", subtitle: "Arm withdraws before pain is felt", icon: "zap" },
            ],
            { caption: "Tracing the withdrawal reflex" },
          ),
          problem:
            "A person touches a hot pan and withdraws their hand before feeling pain. Trace the reflex arc.",
          solution:
            "Heat receptor in skin → sensory neurone → relay neurone in spinal cord → motor neurone → biceps muscle contracts, withdrawing the arm. The impulse reaches the brain slightly later, producing the sensation of pain.",
        },
      },
      questions: [
        {
          id: "mypb5-u2-neuron-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which cell carries impulses from receptors to the central nervous system?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Sensory neurone" },
              { id: "b", text: "Motor neurone" },
              { id: "c", text: "Effector cell" },
              { id: "d", text: "Relay neurone" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Sensory neurone",
                statement: "Carries impulses from receptors to the CNS.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sensory neurones run receptor → CNS; motor neurones run CNS → effector.",
                working: "\\text{receptor to CNS}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Sensory neurone",
            commonErrors: [
              "Confusing sensory and motor neurones — direction of travel is the key.",
            ],
            examinerNote: "B1 for (c).",
          },
        },
        {
          id: "mypb5-u2-neuron-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "How does a neurotransmitter transmit an impulse across a synapse?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It enters the nucleus of the next neurone" },
              { id: "b", text: "It is carried by red blood cells" },
              {
                id: "c",
                text: "It diffuses across the gap and binds receptors on the next neurone",
              },
              {
                id: "d",
                text: "It flows through gap junctions as an electrical current",
              },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Synaptic transmission",
                statement:
                  "Chemical messengers cross the synaptic cleft and bind receptors on the postsynaptic neurone.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Vesicles release neurotransmitter into the cleft by exocytosis.",
                working: "\\text{neurotransmitter release}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Binding to receptors triggers a new action potential.",
                working: "\\text{receptor binding}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "It diffuses across the gap and binds receptors on the next neurone",
            commonErrors: [
              "Describing electrical transmission through the synapse — synapses are chemical.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypb5-u2-neuron-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A student measures reaction time to a light stimulus before and after caffeine consumption. Reaction time decreased. What is the most likely explanation?",
          response: {
            type: "mcq",
            choices: [
              {
                id: "a",
                text: "Caffeine blocks neurotransmitter receptors, slowing impulses",
              },
              { id: "b", text: "Caffeine destroys synapses" },
              {
                id: "c",
                text: "Caffeine increases neurotransmitter release/speed of nerve transmission",
              },
              { id: "d", text: "Caffeine reduces the number of neurons" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Nervous stimulation",
                statement:
                  "Stimulants such as caffeine increase neurotransmitter activity and speed up impulse transmission.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Faster reaction time implies quicker impulse transmission along the reflex/response pathway.",
                working: "\\text{faster impulse}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Caffeine is a known stimulant that increases neurotransmitter release.",
                working: "\\text{stimulant}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Link the observation to increased synaptic transmission.",
                working: "\\text{more neurotransmitter}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Caffeine increases neurotransmitter release/speed of nerve transmission",
            commonErrors: [
              "Choosing the blocking option — blocking would increase reaction time, not decrease it.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypb5-u2-neuron-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A researcher investigates the effect of a new painkiller on the time taken for a hand to withdraw from a hot object.",
          parts: [
            {
              label: "a",
              prompt: "State the independent and dependent variables.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Identify two control variables that must be kept constant.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Describe how the painkiller might act at the synapse to slow the reflex.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate the ethical considerations of this experiment on human volunteers.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Experimental design",
                statement:
                  "Valid tests require controlled variables, a measurable dependent variable and ethical treatment of subjects.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Independent: dose/presence of painkiller; dependent: withdrawal reaction time.",
                working: "\\text{IV drug, DV time}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Both variables correctly identified.",
                working: "\\text{both correct}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Control variables: temperature of stimulus, age/health of volunteers, time of day, instruction to respond as fast as possible.",
                working: "\\text{controls}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Two valid controls listed.",
                working: "\\text{2 controls}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Painkiller may block neurotransmitter receptors (e.g. at pain synapses) or reduce transmitter release, slowing impulse transmission.",
                working: "\\text{block synapse}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Explanation linked specifically to synaptic transmission.",
                working: "\\text{synapse mechanism}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Ethics: volunteers must give informed consent, be protected from harm (burn risk), and be able to withdraw; avoid deception.",
                working: "\\text{consent + safety}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning: "At least two ethical considerations addressed.",
                working: "\\text{2+ ethics}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "IV = painkiller dose, DV = reaction time; controls = stimulus temperature, volunteer characteristics; painkiller blocks synaptic transmission; ethics = consent, safety, right to withdraw",
            commonErrors: [
              "In (a), naming 'speed of withdrawal' as both variables — it is only the dependent variable.",
            ],
            examinerNote:
              "M1 A1 for (a), M1 A1 for (b), M1 A1 for (c), R1 A1 for (d).",
          },
        },
        {
          id: "mypb5-u2-neuron-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many major types of neurones are named in the impulse pathway?",
          response: {
            type: "numeric",
            parts: [{ label: "Neuron types", answer: 3 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Neuron types",
                statement:
                  "Sensory, relay and motor neurones connect receptors to effectors.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sensory, relay and motor neurones give three types.",
                working: "3",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "3 neurone types",
          },
        },
        {
          id: "mypb5-u2-neuron-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "A simple reflex pathway contains a receptor, sensory neurone, relay neurone, motor neurone and effector. Calculate the number of pathway components and the number of synaptic junctions between them.",
          response: {
            type: "numeric",
            parts: [
              { label: "Components", answer: 5 },
              { label: "Synaptic junctions", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Reflex arc",
                statement:
                  "The reflex pathway links receptor to effector through sensory, relay and motor neurones.",
              },
            ],
            steps: [
              {
                reasoning: "There are five named components in the pathway.",
                working: "5\\text{ components}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Four junctions connect five components.",
                working: "5-1=4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "5 components and 4 synaptic junctions",
          },
        },
        {
          id: "mypb5-u2-neuron-q7",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "An impulse reaches the end of a presynaptic neurone.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe the events at the synapse that transmit the impulse to the next neurone.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Explain why synaptic transmission is described as one-way.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Synaptic transmission",
                statement:
                  "Neurotransmitters carry the signal across the synaptic gap and are then removed or broken down.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The impulse causes neurotransmitter release into the synaptic cleft.",
                working: "neurotransmitter\\text{ release}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "The transmitter binds receptors on the postsynaptic neurone and triggers a new impulse.",
                working: "receptor\\text{ binding}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Receptors for the transmitter are located only on the postsynaptic membrane.",
                working: "one\\text{ direction}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "After binding, the transmitter is broken down or reabsorbed, resetting the synapse.",
                working: "transmitter\\text{ removed}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Neurotransmitters cross the gap and bind receptors; direction is one-way because receptors and removal mechanisms are postsynaptic.",
          },
        },
        {
          id: "mypb5-u2-neuron-q8",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "Name the three major brain regions and state how many of them are mainly responsible for conscious thought, coordination or involuntary control.",
          response: {
            type: "numeric",
            parts: [
              { label: "Brain regions", answer: 3 },
              { label: "Regions for involuntary control", answer: 1 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Brain regions",
                statement:
                  "Cerebrum controls conscious thought, cerebellum coordination, and medulla involuntary functions.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The three regions are cerebrum, cerebellum and medulla.",
                working: "3\\text{ regions}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Only the medulla controls involuntary functions such as breathing.",
                working: "medulla=1",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "3 regions; 1 region (medulla) for involuntary control",
          },
        },
        {
          id: "mypb5-u2-neuron-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which chemical carries the impulse across a synapse?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Myelin" },
              { id: "b", text: "Oestrogen" },
              { id: "c", text: "Neurotransmitter" },
              { id: "d", text: "Urea" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Neurotransmitter",
                statement:
                  "Neurotransmitters diffuse across the synaptic cleft to bind receptors.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Myelin insulates axons but does not cross the synapse.",
                working: "neurotransmitter",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Neurotransmitter",
          },
        },
        {
          id: "mypb5-u2-neuron-q10",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "An impulse crosses 4 synapses and each synapse adds 1 ms of delay. Calculate the total synaptic delay and the total number of neurones involved if each synapse connects two neurones.",
          figure: acctTable(
            ["Synapses crossed", "Delay each (ms)", "Neurones in chain"],
            [["4", "1", "5"]],
            { caption: "Synaptic delay data" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Total delay (ms)", answer: 4 },
              { label: "Neurones involved", answer: 5 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Synaptic delay",
                statement:
                  "Total delay = number of synapses × delay per synapse.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Four synapses each delay 1 ms, giving $4\\times1=4$ ms.",
                working: "4\\times1=4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Four synapses link five neurones in a chain.",
                working: "4+1=5",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "4 ms delay and 5 neurones",
          },
        },
        {
          id: "mypb5-u2-neuron-q11",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "A person touches a hot object and withdraws their hand.",
          parts: [
            {
              label: "a",
              prompt: "Trace the reflex arc from receptor to effector.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "State why the response is called a reflex.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Reflex arc",
                statement:
                  "A reflex is an automatic response through receptor, sensory neurone, relay neurone, motor neurone and effector.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "The correct order is receptor → sensory neurone → relay neurone → motor neurone → effector.",
                working: "R-S-R-M-E",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "The effector is the muscle that contracts to withdraw the hand.",
                working: "muscle\\text{ effector}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "The response is automatic and does not require conscious decision by the cerebrum.",
                working: "automatic",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "It is fast because the pathway is short and often bypasses the brain.",
                working: "fast\\text{ pathway}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Receptor → sensory → relay → motor → effector; it is automatic and rapid.",
          },
        },
        {
          id: "mypb5-u2-neuron-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which sequence correctly orders the reflex arc?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Motor → receptor → sensory → effector" },
              {
                id: "b",
                text: "Effector → motor → relay → sensory → receptor",
              },
              {
                id: "c",
                text: "Receptor → sensory → relay → motor → effector",
              },
              { id: "d", text: "Sensory → receptor → motor → relay" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Reflex pathway",
                statement:
                  "Impulses travel from receptor through sensory and relay neurones to a motor neurone and effector.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The signal always begins at the receptor and ends at the effector.",
                working: "receptor\\to effector",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(c)** Receptor → sensory → relay → motor → effector",
          },
        },
        {
          id: "mypb5-u2-neuron-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A nervous pathway uses 8 sensory neurones, 4 relay neurones and 8 motor neurones. Calculate the total number of neurones and the number that are sensory or motor.",
          figure: acctTable(
            ["Neurone type", "Sensory", "Relay", "Motor", "Total"],
            [["Number", "8", "4", "8", "20"]],
            { caption: "Neurone counts in the pathway" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Total neurones", answer: 20 },
              { label: "Sensory plus motor", answer: 16 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Neuron count",
                statement: "Total neurones = sensory + relay + motor.",
              },
            ],
            steps: [
              {
                reasoning: "Total = $8+4+8=20$ neurones.",
                working: "8+4+8=20",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Sensory + motor = $8+8=16$.",
                working: "8+8=16",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "20 total neurones; 16 sensory or motor",
          },
        },
        {
          id: "mypb5-u2-neuron-q14",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What is the role of myelin?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "It produces neurotransmitters" },
              {
                id: "b",
                text: "It insulates the axon and speeds impulse transmission",
              },
              { id: "c", text: "It forms the synaptic cleft" },
              { id: "d", text: "It stores glucose" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Myelin",
                statement:
                  "Myelin insulates axons and allows saltatory conduction.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Myelinated axons transmit impulses faster than unmyelinated axons.",
                working: "myelin\\text{ speeds}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** It insulates the axon and speeds impulse transmission",
          },
        },
        {
          id: "mypb5-u2-neuron-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which brain region coordinates balance and movement?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Hypothalamus" },
              { id: "b", text: "Cerebellum" },
              { id: "c", text: "Medulla" },
              { id: "d", text: "Cerebrum" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Cerebellum",
                statement:
                  "The cerebellum coordinates movement, posture and balance.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The cerebrum is for conscious thought and the medulla for involuntary control.",
                working: "cerebellum",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** Cerebellum",
          },
        },
        {
          id: "mypb5-u2-neuron-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Why must neurotransmitters be removed after crossing a synapse?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "To increase blood pressure" },
              {
                id: "b",
                text: "To allow the synapse to reset for the next impulse",
              },
              { id: "c", text: "To make the neurone longer" },
              { id: "d", text: "To produce more DNA" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Synapse reset",
                statement:
                  "Neurotransmitter breakdown or reuptake prevents continuous stimulation.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Removal stops the postsynaptic neurone from remaining depolarised.",
                working: "reset",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(b)** To allow the synapse to reset for the next impulse",
          },
        },
      ],
    },
    {
      id: "mypb5-u2-endocrine",
      title: "The endocrine system and hormones",
      skill:
        "Compare hormonal and nervous coordination and explain negative feedback control of blood glucose and other variables.",
      lesson: {
        sections: [
          {
            heading: "Hormonal coordination",
            figure: compareTables(
              {
                title: "Nervous system",
                columns: ["Speed", "Target", "Duration"],
                rows: [["Fast", "Specific cells", "Short-lived"]],
              },
              {
                title: "Hormonal system",
                columns: ["Speed", "Target", "Duration"],
                rows: [["Slow", "Cells with matching receptors", "Long-lasting"]],
              },
              { caption: "Nervous versus hormonal coordination" },
            ),
            body: "**Endocrine glands** (pancreas, thyroid, adrenal, pituitary) release **hormones** directly into the blood. Hormones are slower-acting than nerve impulses but their effects are widespread and long-lasting. Target cells have specific **receptors** — only cells with matching receptors respond.",
          },
          {
            heading: "Blood glucose control",
            figure: processFigure(
              [
                { title: "Glucose rises", subtitle: "After a meal, blood glucose increases", icon: "arrow-right" },
                { title: "Insulin released", subtitle: "Pancreas detects high glucose", icon: "droplets" },
                { title: "Glucose falls", subtitle: "Cells take up glucose; liver stores glycogen", icon: "check-circle" },
                { title: "Glucagon released", subtitle: "If glucose drops too low, glycogen is broken down", icon: "repeat" },
              ],
              { layout: "cycle", loop: true, caption: "Negative feedback maintains blood glucose" },
            ),
            body: "When blood glucose rises after a meal, the **pancreas** releases **insulin**, which increases glucose uptake by cells and promotes glycogen storage in the liver — glucose falls. When glucose drops, **glucagon** is released, stimulating glycogen breakdown — glucose rises. This is **negative feedback** maintaining homeostasis.",
          },
          {
            heading: "Other hormones and disorders",
            figure: compareTables(
              {
                title: "Type 1 diabetes",
                columns: ["Cause", "Insulin", "Management"],
                rows: [
                  ["Pancreatic cells fail", "None produced", "Insulin injections"],
                ],
              },
              {
                title: "Type 2 diabetes",
                columns: ["Cause", "Insulin", "Management"],
                rows: [
                  ["Insulin resistance", "Produced but ineffective", "Diet, exercise, medication"],
                ],
              },
              { caption: "Comparing the two forms of diabetes" },
            ),
            body: "The **thyroid** releases thyroxine controlling metabolic rate under pituitary **TSH** control. **Adrenaline** (adrenal medulla) prepares the body for fight-or-flight. Failure of insulin production causes **type 1 diabetes**; insulin resistance causes **type 2 diabetes**, managed by diet, exercise and medication.",
          },
        ],
        keyFormulas: [
          {
            name: "High glucose",
            statement: "Glucose ↑ → insulin ↑ → uptake/storage ↑ → glucose ↓",
          },
          {
            name: "Low glucose",
            statement:
              "Glucose ↓ → glucagon ↑ → glycogen breakdown → glucose ↑",
          },
          {
            name: "Nervous vs hormonal",
            statement:
              "Nerves: fast, targeted, short-lived; hormones: slow, widespread, long-lasting",
          },
        ],
        workedExample: {
          figure: processFigure(
            [
              { title: "Stimulus", subtitle: "Sugary drink raises blood glucose", icon: "arrow-right" },
              { title: "Response", subtitle: "Pancreas releases insulin", icon: "droplets" },
              { title: "Correction", subtitle: "Glucose uptake and storage lower glucose", icon: "check-circle" },
              { title: "Set point", subtitle: "Glucose returns to normal; insulin secretion falls", icon: "repeat" },
            ],
            { layout: "cycle", loop: true, caption: "Negative feedback loop for blood glucose" },
          ),
          problem:
            "Explain, using negative feedback, why blood glucose returns to normal after a sugary drink.",
          solution:
            "Sugar raises blood glucose; the pancreas detects this and secretes insulin; insulin promotes glucose uptake and glycogen storage; glucose falls back toward the set point and insulin secretion decreases.",
        },
      },
      questions: [
        {
          id: "mypb5-u2-hormone-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which hormone lowers blood glucose levels?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Insulin" },
              { id: "b", text: "Thyroxine" },
              { id: "c", text: "Glucagon" },
              { id: "d", text: "Adrenaline" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Insulin",
                statement:
                  "Pancreatic hormone that lowers blood glucose by promoting cellular uptake and glycogen storage.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Insulin is the glucose-lowering hormone; glucagon raises it.",
                working: "\\text{insulin lowers glucose}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Insulin",
            commonErrors: ["Choosing glucagon — it raises blood glucose."],
            examinerNote: "B1 for (c).",
          },
        },
        {
          id: "mypb5-u2-hormone-q2",
          difficulty: "core",
          totalMarks: 2,
          stem: "How do hormones differ from nerve impulses in their action?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Hormones travel along nerves" },
              {
                id: "b",
                text: "Hormones act only on the gland that made them",
              },
              { id: "c", text: "Hormones act faster but on fewer cells" },
              {
                id: "d",
                text: "Hormones are slower, widespread and longer-lasting",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Hormonal vs nervous",
                statement:
                  "Hormones travel in blood — slower onset, widespread targets, longer duration.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Hormones diffuse through blood to all tissues with matching receptors.",
                working: "\\text{blood transport}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Effects are slower but prolonged compared with nerve impulses.",
                working: "\\text{slow, long-lasting}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Hormones are slower, widespread and longer-lasting",
            commonErrors: [
              "Reversing the comparison — nerves are fast and targeted; hormones are slow and widespread.",
            ],
            examinerNote: "M1 A1.",
          },
        },
        {
          id: "mypb5-u2-hormone-q3",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "A patient has very high blood glucose and produces little or no insulin. Which statement best describes their condition?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Hypoglycaemia" },
              { id: "b", text: "Hyperthyroidism" },
              { id: "c", text: "Type 2 diabetes caused by insulin resistance" },
              {
                id: "d",
                text: "Type 1 diabetes caused by failure of insulin-producing cells",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "context",
                name: "Diabetes",
                statement:
                  "Type 1 = no insulin production (autoimmune); type 2 = insulin resistance with relative deficiency.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Little or no insulin indicates failure of the insulin-producing beta cells.",
                working: "\\text{no insulin}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "This is type 1 diabetes, typically managed with injected insulin.",
                working: "\\text{type 1}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Distinguish from type 2 where insulin is produced but cells resist it.",
                working: "\\text{type 2 = resistance}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Type 1 diabetes caused by failure of insulin-producing cells",
            commonErrors: [
              "Choosing type 2 — that involves insulin resistance, not absent insulin.",
            ],
            examinerNote: "M1 M1 A1.",
          },
        },
        {
          id: "mypb5-u2-hormone-q4",
          difficulty: "challenge",
          totalMarks: 8,
          stem: "A student measures blood glucose in a volunteer every 15 minutes for two hours after drinking a glucose solution.",
          parts: [
            {
              label: "a",
              prompt:
                "Predict the shape of the blood glucose curve and explain why.",
              marks: 2,
            },
            {
              label: "b",
              prompt:
                "Identify the independent and dependent variables in this investigation.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "Describe the role of insulin in returning blood glucose to its set point.",
              marks: 2,
            },
            {
              label: "d",
              prompt:
                "Evaluate one benefit and one drawback of using a continuous glucose monitor instead of finger-prick tests for a diabetic patient.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Homeostasis",
                statement:
                  "Negative feedback via insulin returns blood glucose to its set point after a rise.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Glucose rises sharply after drinking the solution, then falls back as insulin acts.",
                working: "\\text{rise then fall}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Shape explained by insulin response and glucose utilisation/storage.",
                working: "\\text{insulin response}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Independent: time since drinking glucose (or glucose intake); dependent: blood glucose concentration.",
                working: "\\text{IV time, DV glucose}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Both variables correctly identified.",
                working: "\\text{both correct}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Insulin binds target cells, increasing glucose uptake and promoting glycogen/fat storage.",
                working: "\\text{insulin action}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Result: blood glucose falls toward the set point.",
                working: "\\text{glucose falls}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "d",
                reasoning:
                  "Benefit: continuous data reveals trends and hypoglycaemia alarms; drawback: cost, calibration, skin irritation or over-reliance on technology.",
                working: "\\text{continuous data vs cost}",
                marks: 1,
                markCode: "R",
              },
              {
                part: "d",
                reasoning:
                  "Balanced evaluation with one benefit and one drawback.",
                working: "\\text{balanced}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) rise then fall curve; (b) IV = time/glucose dose, DV = blood glucose; (c) insulin increases uptake and storage, lowering glucose; (d) benefit = continuous monitoring, drawback = cost/maintenance issues",
            commonErrors: [
              "In (a), predicting a flat line — glucose intake must raise levels first.",
            ],
            examinerNote:
              "M1 A1 for (a), M1 A1 for (b), M1 A1 for (c), R1 A1 for (d).",
          },
        },
        {
          id: "mypb5-u2-hormone-q5",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "How many hormones are used by the pancreas to regulate blood glucose?",
          response: {
            type: "numeric",
            parts: [{ label: "Pancreatic hormones", answer: 2 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Blood glucose hormones",
                statement:
                  "Insulin lowers blood glucose and glucagon raises it.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Insulin and glucagon are the two pancreatic hormones controlling blood glucose.",
                working: "2",
                marks: 1,
                markCode: "M",
              },
            ],
            finalAnswer: "2 hormones",
          },
        },
        {
          id: "mypb5-u2-hormone-q6",
          difficulty: "core",
          totalMarks: 2,
          stem: "Insulin lowers blood glucose from 11 mmol/L to 6 mmol/L. Glucagon then raises it from 4 mmol/L to 8 mmol/L. Calculate the decrease caused by insulin and the increase caused by glucagon.",
          figure: acctTable(
            ["Hormone", "Initial (mmol/L)", "Final (mmol/L)", "Change"],
            [
              ["Insulin", "11", "6", "−5"],
              ["Glucagon", "4", "8", "+4"],
            ],
            { caption: "Blood glucose changes under each hormone" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Decrease (mmol/L)", answer: 5 },
              { label: "Increase (mmol/L)", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Glucose change",
                statement: "Change = final value - initial value.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Insulin change = $6-11=-5$, a decrease of 5 mmol/L.",
                working: "11-6=5",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Glucagon change = $8-4=+4$ mmol/L.",
                working: "8-4=4",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Decrease = 5 mmol/L; increase = 4 mmol/L",
          },
        },
        {
          id: "mypb5-u2-hormone-q7",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Blood glucose rises after eating carbohydrates.",
          parts: [
            {
              label: "a",
              prompt:
                "Describe the negative-feedback response that returns glucose toward normal.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain what happens when blood glucose falls too low.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Negative feedback",
                statement:
                  "The output of a control system reduces the stimulus that triggered it.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "High glucose stimulates pancreatic insulin release.",
                working: "glucose\\uparrow\\to insulin",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Insulin promotes uptake and glycogen storage, so glucose falls and insulin secretion decreases.",
                working: "glucose\\downarrow",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Low glucose stimulates glucagon release from the pancreas.",
                working: "glucose\\downarrow\\to glucagon",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Glucagon stimulates glycogen breakdown, raising blood glucose again.",
                working: "glycogen\\to glucose",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Insulin lowers high glucose; glucagon raises low glucose, maintaining homeostasis by negative feedback.",
          },
        },
        {
          id: "mypb5-u2-hormone-q8",
          difficulty: "foundation",
          totalMarks: 2,
          stem: "A hormone signal lasts 20 minutes while a nerve impulse lasts 0.02 seconds. Calculate how many times longer the hormonal response lasts, expressed as a simple ratio.",
          figure: acctTable(
            ["Signal", "Duration", "In minutes"],
            [
              ["Hormone", "20 min", "20"],
              ["Nerve impulse", "0.02 s", "0.02 ÷ 60"],
            ],
            { caption: "Comparing signal durations" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Hormone time (min)", answer: 20 },
              { label: "Nerve time converted (min)", answer: 0.000333 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Nervous vs hormonal",
                statement:
                  "Nerve impulses are fast and short-lived; hormones are slower, widespread and longer-lasting.",
              },
            ],
            steps: [
              {
                reasoning: "The hormone acts for 20 minutes.",
                working: "20\\text{ min}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Convert 0.02 s to minutes: $0.02/60=0.000333$ min.",
                working: "0.02/60",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Hormone = 20 min; nerve impulse ≈ 0.000333 min",
          },
        },
        {
          id: "mypb5-u2-hormone-q9",
          difficulty: "core",
          totalMarks: 1,
          stem: "Which hormone is released when blood glucose falls too low?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Glucagon" },
              { id: "b", text: "FSH" },
              { id: "c", text: "Insulin" },
              { id: "d", text: "Progesterone" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Glucagon",
                statement:
                  "Glucagon stimulates glycogen breakdown to raise blood glucose.",
              },
            ],
            steps: [
              {
                reasoning: "Glucagon opposes insulin when glucose is low.",
                working: "glucagon",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Glucagon",
          },
        },
        {
          id: "mypb5-u2-hormone-q10",
          difficulty: "challenge",
          totalMarks: 2,
          stem: "Blood glucose rises from a set point of 5 mmol/L to a peak of 11 mmol/L, then returns to 5 mmol/L. Calculate the peak increase and the final decrease.",
          figure: acctTable(
            ["Stage", "Blood glucose (mmol/L)"],
            [
              ["Set point", "5"],
              ["Peak", "11"],
              ["Return", "5"],
            ],
            { caption: "Blood glucose excursion after a meal" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Peak increase (mmol/L)", answer: 6 },
              { label: "Final decrease (mmol/L)", answer: 6 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Homeostasis",
                statement:
                  "Negative feedback returns a variable toward its set point.",
              },
            ],
            steps: [
              {
                reasoning: "Peak increase = $11-5=6$ mmol/L.",
                working: "11-5=6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Final decrease = $11-5=6$ mmol/L back to the set point.",
                working: "11-5=6",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Increase = 6 mmol/L; decrease = 6 mmol/L",
          },
        },
        {
          id: "mypb5-u2-hormone-q11",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "Compare nervous and hormonal coordination.",
          parts: [
            {
              label: "a",
              prompt: "State two differences in speed and duration of action.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "Explain why hormones only affect certain cells.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Coordination systems",
                statement:
                  "Nerves are fast, targeted and short-lived; hormones are slower, widespread and long-lasting.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Nerve impulses act within milliseconds along specific pathways.",
                working: "fast\\text{ nerves}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Hormones travel in blood and produce longer-lasting effects.",
                working: "slow\\text{ widespread}",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Hormones circulate throughout the body in the bloodstream.",
                working: "blood\\text{ transport}",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Only target cells with matching receptors respond to a hormone.",
                working: "specific\\text{ receptors}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Nerves are fast and targeted; hormones are slower and widespread; receptors make hormone action specific.",
          },
        },
        {
          id: "mypb5-u2-hormone-q12",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "What causes type 1 diabetes?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "A lack of neurotransmitters" },
              { id: "b", text: "High blood pressure" },
              { id: "c", text: "Too much glucagon only" },
              {
                id: "d",
                text: "Insufficient insulin production by the pancreas",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Type 1 diabetes",
                statement:
                  "Type 1 diabetes results from failure of insulin-producing pancreatic cells.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Without insulin, glucose cannot be taken up effectively by cells.",
                working: "no\\text{ insulin}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** Insufficient insulin production by the pancreas",
          },
        },
        {
          id: "mypb5-u2-hormone-q13",
          difficulty: "core",
          totalMarks: 2,
          stem: "A patient's blood glucose is 9 mmol/L. An insulin treatment reduces it by 3 mmol/L. Calculate the final glucose concentration and the amount removed.",
          figure: acctTable(
            ["Value", "Blood glucose (mmol/L)"],
            [
              ["Before treatment", "9"],
              ["Reduction by insulin", "−3"],
              ["After treatment", "6"],
            ],
            { caption: "Effect of insulin treatment on blood glucose" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Final glucose (mmol/L)", answer: 6 },
              { label: "Amount removed (mmol/L)", answer: 3 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Change calculation",
                statement: "Final value = initial value - reduction.",
              },
            ],
            steps: [
              {
                reasoning: "Final glucose = $9-3=6$ mmol/L.",
                working: "9-3=6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The amount removed is the stated reduction of 3 mmol/L.",
                working: "3\\text{ mmol/L}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Final = 6 mmol/L; removed = 3 mmol/L",
          },
        },
        {
          id: "mypb5-u2-hormone-q14",
          difficulty: "foundation",
          totalMarks: 4,
          stem: "A student explains blood glucose control.",
          parts: [
            {
              label: "a",
              prompt: "State the role of insulin after a meal.",
              marks: 2,
            },
            {
              label: "b",
              prompt: "State the role of glucagon during fasting.",
              marks: 2,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Glucose hormones",
                statement: "Insulin lowers glucose; glucagon raises it.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Insulin is released when glucose rises after eating.",
                working: "insulin\\uparrow",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "It promotes cell uptake and liver glycogen storage, lowering glucose.",
                working: "uptake+storage",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Glucagon is released when glucose falls during fasting.",
                working: "glucagon\\uparrow",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "It stimulates glycogen breakdown in the liver, raising glucose.",
                working: "glycogen\\to glucose",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Insulin lowers glucose after meals; glucagon raises it during fasting.",
          },
        },
        {
          id: "mypb5-u2-hormone-q15",
          difficulty: "core",
          totalMarks: 1,
          stem: "Why does a hormone affect only some cells in the body?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "All cells have identical receptors" },
              { id: "b", text: "Hormones cannot enter the blood" },
              { id: "c", text: "Hormones move by nerve impulses" },
              { id: "d", text: "Only cells with matching receptors respond" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Target cells",
                statement:
                  "Hormones bind specific receptors, so only target cells respond.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Receptor specificity makes hormone action selective despite blood transport.",
                working: "receptors",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Only cells with matching receptors respond",
          },
        },
        {
          id: "mypb5-u2-hormone-q16",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "Which statement best defines negative feedback?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "The response increases the original stimulus" },
              { id: "b", text: "Hormones always act faster than nerves" },
              { id: "c", text: "All body variables change randomly" },
              {
                id: "d",
                text: "The response reduces the original stimulus to maintain a set point",
              },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Negative feedback",
                statement:
                  "A change triggers a response that opposes and reduces the change.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Negative feedback stabilises variables such as blood glucose.",
                working: "opposes\\text{ stimulus}",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer:
              "**(d)** The response reduces the original stimulus to maintain a set point",
          },
        },
        {
          id: "mypb5-u2-hormone-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The figure shows insulin release measured in a volunteer over time after a glucose drink. Calculate the time taken to reach peak insulin, the fold increase from the 2 ng/mL baseline to the 16 ng/mL peak, and the final concentration after it falls to 4 ng/mL.",
          figure: acctTable(
            ["Time (min)", "Insulin (ng/mL)"],
            [
              ["0", "2"],
              ["30", "16"],
              ["90", "4"],
            ],
            { caption: "Insulin concentration after a glucose drink" },
          ),
          response: {
            type: "numeric",
            parts: [
              { label: "Peak time (min)", answer: 30 },
              { label: "Fold increase", answer: 8 },
              { label: "Final concentration (ng/mL)", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Insulin response",
                statement:
                  "Insulin is released by the pancreas after a meal and falls again as glucose returns to normal.",
              },
            ],
            steps: [
              {
                reasoning:
                  "The table shows insulin peaks at 30 minutes after the drink.",
                working: "t_{\\text{peak}}=30\\text{ min}",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Fold increase = $16/2=8$ times the baseline concentration.",
                working: "16/2=8",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "By 90 minutes insulin has fallen to 4 ng/mL as glucose returns toward its set point.",
                working: "4\\text{ ng/mL}",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "30 min; 8-fold increase; 4 ng/mL",
          },
        },
      ],
    },
  ],
};

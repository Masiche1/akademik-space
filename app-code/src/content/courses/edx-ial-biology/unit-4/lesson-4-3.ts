import type { Lesson } from "../../../types.ts";
import {
  acctTable,
  compareTables,
  graphFigure,
  neuronFigure,
  processFigure,
} from "../figures.ts";

export const lesson43: Lesson = {
  id: "edialbio-u4-lesson-4-3",
  code: "4-3",
  title: "Nervous and Hormonal Coordination",
  goal: "I CAN describe nerve impulses, synapses and hormonal communication.",
  standards: ["IB4 Metabolism, homeostasis and response", "Coordination"],
  vocabulary: [
    { term: "Neuron", definition: "Nerve cell transmitting impulses." },
    {
      term: "Resting potential",
      definition: "Membrane potential ~−70 mV when neuron inactive.",
    },
    {
      term: "Action potential",
      definition: "Rapid depolarisation propagating along axon.",
    },
    {
      term: "Synapse",
      definition:
        "Junction between neurons where neurotransmitters pass signals.",
    },
  ],
  concepts: [
    {
      id: "edialbio-u4-neuron",
      title: "Nerve impulses",
      skill: "Describe resting/action potentials and impulse propagation.",
      lesson: {
        sections: [
          {
            heading: "Resting potential",
            figure: neuronFigure(
              "A neuron — the Na⁺/K⁺ pump maintains ~−70 mV inside",
            ),
            body: "Inside neuron ~−70 mV relative to outside. Maintained by Na⁺/K⁺ pump (3 Na⁺ out, 2 K⁺ in) and selective permeability. K⁺ leaks out → negative inside. Requires ATP.",
          },
          {
            heading: "Action potential",
            figure: graphFigure({
              x: [0, 5],
              y: [-80, 50],
              grid: true,
              axes: true,
              series: [
                {
                  kind: "points",
                  points: [
                    [0, -70], [0.8, -55], [1.2, 40], [1.8, 45], [2.5, -75], [3.2, -70], [5, -70],
                  ],
                  color: "#1d4ed8",
                  label: "membrane potential (mV)",
                },
              ],
              points: [
                { at: [1.2, 40], label: "peak ~+40 mV" },
                { at: [0, -70], label: "resting ~−70 mV" },
              ],
              caption: "Action potential: rapid depolarisation then repolarisation",
            }),
            body: "Stimulus depolarises membrane: Na⁺ channels open → Na⁺ floods in → +40 mV. Na⁺ channels close, K⁺ channels open → K⁺ leaves → repolarisation. Myelin sheath + nodes of Ranvier → saltatory conduction (faster). Impulse is all-or-nothing.",
          },
          {
            heading: "Synapse",
            figure: processFigure(
              [
                { title: "Action potential", subtitle: "reaches axon terminal", icon: "zap" },
                { title: "Ca²⁺ enters", subtitle: "vesicles fuse with membrane", icon: "droplets" },
                { title: "Neurotransmitter", subtitle: "diffuses across cleft", icon: "arrow-right" },
                { title: "Receptors", subtitle: "bind → new impulse", icon: "check-circle" },
              ],
              { layout: "row", caption: "Synaptic transmission is one-way" },
            ),
            body: "Impulse reaches axon terminal → Ca²⁺ enters → neurotransmitter vesicles fuse → release into synaptic cleft → bind receptors on next neuron → new impulse. One-way transmission; can be excitatory or inhibitory.",
          },
        ],
        keyFormulas: [
          { name: "Resting", statement: "−70 mV; Action peak: +40 mV" },
        ],
        workedExample: {
          problem: "Why is the nerve impulse all-or-nothing?",
          figure: graphFigure({
            x: [0, 5],
            y: [-80, 50],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, -70], [1.0, -70], [1.5, 40], [2.0, 45], [2.5, -75], [3.0, -70], [5, -70],
                ],
                color: "#b45309",
                label: "strong stimulus — full AP",
              },
              {
                kind: "points",
                points: [
                  [0, -70], [1.0, -70], [1.5, -60], [2.0, -68], [3.0, -70], [5, -70],
                ],
                color: "#64748b",
                label: "weak stimulus — no AP",
                dashed: true,
              },
            ],
            points: [
              { at: [1.2, -50], label: "threshold ~−55 mV" },
            ],
            caption: "Below threshold no impulse; above it the full AP fires",
          }),
          solution:
            "Once threshold potential reached, full depolarisation occurs regardless of stimulus strength — either fires completely or not at all.",
        },
      },
      questions: [
        {
          id: "edialbio-neur-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "What maintains the resting potential of a neuron?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Diffusion of glucose" },
              { id: "b", text: "Osmosis" },
              { id: "c", text: "Na⁺/K⁺ pump" },
              { id: "d", text: "Photosynthesis" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Resting potential",
                statement: "Na⁺/K⁺ pump maintains −70 mV.",
              },
            ],
            steps: [
              {
                reasoning: "Pump actively transports ions.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** Na⁺/K⁺ pump",
          },
        },
        {
          id: "edialbio-neur-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Describe the sequence of an action potential.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Action potential",
                statement: "Depolarisation → repolarisation.",
              },
            ],
            steps: [
              {
                reasoning: "Na⁺ channels open → Na⁺ enters → depolarisation.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Peak ~+40 mV then Na⁺ channels close.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "K⁺ channels open → K⁺ leaves → repolarisation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Na⁺ in → depolarise → K⁺ out → repolarise",
            commonErrors: ["Wrong ion order."],
          },
        },
        {
          id: "edialbio-neur-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain why myelinated neurons conduct impulses faster.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Myelin",
                statement: "Saltatory conduction at nodes.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Myelin sheath insulates axon preventing ion flow across membrane.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Impulse 'jumps' between nodes of Ranvier (saltatory).",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Only depolarisation at nodes → faster propagation.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Conclude speed advantage.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Saltatory conduction at nodes → faster",
            commonErrors: ["Saying myelin conducts electricity."],
          },
        },
        {
          id: "edialbio-neur-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe synaptic transmission.",
          figure: processFigure(
            [
              { title: "Presynaptic AP", subtitle: "reaches axon terminal", icon: "zap" },
              { title: "Ca²⁺ influx", subtitle: "triggers vesicle fusion", icon: "droplets" },
              { title: "Cleft", subtitle: "neurotransmitter diffuses", icon: "arrow-right" },
              { title: "Postsynaptic", subtitle: "receptors → new AP", icon: "check-circle" },
            ],
            { layout: "row", caption: "One-way synaptic transmission" },
          ),
          parts: [
            {
              label: "a",
              prompt: "Arrival of impulse at presynaptic terminal.",
              marks: 3,
            },
            { label: "b", prompt: "Neurotransmitter release.", marks: 4 },
            { label: "c", prompt: "Postsynaptic response.", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Synapse",
                statement:
                  "Ca²⁺ → vesicle fusion → neurotransmitter → receptors.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Action potential reaches axon terminal.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Voltage-gated Ca²⁺ channels open.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Ca²⁺ enters terminal.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Ca²⁺ triggers synaptic vesicle fusion with membrane.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Neurotransmitter released into cleft (e.g. acetylcholine).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Diffuses across ~20 nm gap.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Binds to receptors on postsynaptic membrane.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Receptor binding opens ion channels.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Na⁺ enters → depolarisation → new action potential.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Enzymes break down neurotransmitter; reuptake.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "AP → Ca²⁺ → vesicle → neurotransmitter → receptors → new AP",
            commonErrors: ["Saying neurotransmitter enters cell."],
          },
        },
      ],
    },
    {
      id: "edialbio-u4-hormones",
      title: "Hormonal coordination",
      skill:
        "Compare nervous and hormonal systems and describe endocrine glands and feedback.",
      lesson: {
        sections: [
          {
            heading: "Nervous vs hormonal",
            figure: compareTables(
              {
                title: "Nervous system",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Speed", "Very fast (milliseconds)"],
                  ["Target", "Specific cells via synapses"],
                  ["Duration", "Short-lived impulses"],
                  ["Route", "Direct along neurons"],
                ],
              },
              {
                title: "Hormonal system",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Speed", "Slower (seconds to minutes)"],
                  ["Target", "Widespread via bloodstream"],
                  ["Duration", "Long-lasting effects"],
                  ["Route", "Blood-borne to receptor cells"],
                ],
              },
              { caption: "Nervous vs hormonal coordination" },
            ),
            body: "Nervous: fast, specific, short-lived, direct to target. Hormonal: slower, widespread, long-lasting, via bloodstream. Complementary — nervous for rapid responses, hormonal for sustained regulation.",
          },
          {
            heading: "Endocrine glands",
            figure: acctTable(
              ["Gland", "Hormone(s)", "Main role"],
              [
                ["Pituitary", "Growth hormone, TSH, ACTH", "'Master gland' — controls other glands"],
                ["Thyroid", "Thyroxine", "Regulates metabolic rate"],
                ["Pancreas", "Insulin, glucagon", "Controls blood glucose"],
                ["Adrenal", "Adrenaline, cortisol", "Stress response, metabolism"],
                ["Gonads", "Sex hormones", "Reproduction and development"],
              ],
              { title: "Major endocrine glands", caption: "Hormone sources and roles" },
            ),
            body: "Pituitary: 'master gland' — growth hormone, TSH, ACTH etc. Thyroid: thyroxine (metabolism). Pancreas: insulin/glucagon (glucose). Adrenal: adrenaline (fight/flight), cortisol. Gonads: sex hormones. Each hormone has target cells with specific receptors.",
          },
          {
            heading: "Hormone action",
            figure: compareTables(
              {
                title: "Steroid hormones",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Examples", "Thyroxine, cortisol, sex hormones"],
                  ["Entry", "Lipid-soluble — crosses membrane"],
                  ["Receptor", "Intracellular → binds DNA"],
                  ["Effect", "Changes gene expression — slower, longer"],
                ],
              },
              {
                title: "Peptide hormones",
                columns: ["Feature", "Detail"],
                rows: [
                  ["Examples", "Insulin, adrenaline, glucagon"],
                  ["Entry", "Cannot cross membrane"],
                  ["Receptor", "Surface receptor → second messenger"],
                  ["Effect", "Fast cellular response"],
                ],
              },
              { caption: "Steroid vs peptide hormone mechanisms" },
            ),
            body: "Hormones bind receptors on target cells → trigger response. Steroid hormones enter cell, bind DNA → affect gene expression. Peptide hormones bind surface receptors → second messenger cascade. Feedback loops maintain levels.",
          },
        ],
        keyFormulas: [],
        workedExample: {
          problem: "Why does adrenaline act faster than thyroxine?",
          figure: compareTables(
            {
              title: "Adrenaline (peptide)",
              columns: ["Step", "Detail"],
              rows: [
                ["Receptor", "Binds cell-surface receptor"],
                ["Mechanism", "Second messenger cascade"],
                ["Speed", "Fast (seconds)"],
              ],
            },
            {
              title: "Thyroxine (steroid)",
              columns: ["Step", "Detail"],
              rows: [
                ["Receptor", "Enters cell, binds intracellular receptor"],
                ["Mechanism", "Alters gene expression"],
                ["Speed", "Slow (hours)"],
              ],
            },
            { caption: "Speed of hormonal action" },
          ),
          solution:
            "Adrenaline is peptide → surface receptors → fast second messenger cascade. Thyroxine is steroid → enters cell → changes gene expression → slower.",
        },
      },
      questions: [
        {
          id: "edialbio-horm-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "Which gland produces adrenaline?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Adrenal" },
              { id: "b", text: "Thyroid" },
              { id: "c", text: "Pituitary" },
              { id: "d", text: "Pancreas" },
            ],
            correctChoiceId: "a",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Adrenal",
                statement: "Produces adrenaline/cortisol.",
              },
            ],
            steps: [
              {
                reasoning: "Adrenal medulla → adrenaline.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(a)** Adrenal",
          },
        },
        {
          id: "edialbio-horm-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Give two differences between nervous and hormonal communication.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "comparison",
                name: "Nervous vs hormonal",
                statement: "Speed, specificity, duration.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Nervous: fast (ms); hormonal: slower (seconds-minutes).",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Nervous: specific target; hormonal: widespread via blood.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Nervous: short-lived; hormonal: long-lasting.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Speed, specificity, duration differ",
            commonErrors: ["Saying hormones are faster."],
          },
        },
        {
          id: "edialbio-horm-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "Explain how steroid hormones differ from peptide hormones in mechanism.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Hormone types",
                statement: "Steroid enters cell; peptide surface receptor.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Steroid: lipid-soluble → crosses membrane → binds intracellular receptor → affects DNA.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Slower but longer-lasting effect.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Peptide: binds surface receptor → second messenger → fast response.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "Cannot cross membrane.", marks: 1, markCode: "A" },
            ],
            finalAnswer:
              "Steroid: intracellular receptor; peptide: surface receptor",
            commonErrors: ["Saying all hormones enter cells."],
          },
        },
        {
          id: "edialbio-horm-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "Describe how hormones coordinate the body's response to stress.",
          figure: processFigure(
            [
              { title: "Stressor", subtitle: "threat detected", icon: "brain" },
              { title: "Sympathetic NS", subtitle: "fast nerve signals", icon: "zap" },
              { title: "Adrenaline", subtitle: "peptide — prolongs response", icon: "droplets" },
              { title: "Cortisol", subtitle: "steroid — sustained mobilisation", icon: "clock" },
            ],
            { layout: "row", caption: "Hormonal coordination of the stress response" },
          ),
          parts: [
            {
              label: "a",
              prompt: "Immediate response (sympathetic).",
              marks: 4,
            },
            { label: "b", prompt: "Hormonal response (adrenaline).", marks: 3 },
            { label: "c", prompt: "Long-term response (cortisol).", marks: 3 },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "method",
                name: "Stress response",
                statement: "Fight or flight via sympathetic + hormones.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Sympathetic nervous system activated.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Heart rate ↑, bronchi dilate, blood to muscles.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Digestion slows, pupils dilate.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "Prepares body for action.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Adrenal medulla releases adrenaline.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Prolongs sympathetic effects.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Increases glucose release from liver.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Adrenal cortex releases cortisol (steroid).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Longer-term energy mobilisation.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning: "Suppresses immune/inflammatory responses.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer: "Sympathetic + adrenaline + cortisol → fight/flight",
            commonErrors: ["Missing cortisol."],
          },
        },
        {
          id: "edialbio-horm-q5",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The graph shows blood concentrations of adrenaline and cortisol during and after a stressful event. (a) Compare the patterns of the two hormones. (b) Explain the difference in terms of hormone type and the body's needs.",
          figure: graphFigure({
            x: [0, 8],
            y: [0, 100],
            grid: true,
            axes: true,
            series: [
              {
                kind: "points",
                points: [
                  [0, 5], [0.5, 80], [1.0, 60], [2.0, 30], [3.0, 10], [8, 5],
                ],
                color: "#dc2626",
                label: "adrenaline (relative units)",
              },
              {
                kind: "points",
                points: [
                  [0, 5], [1.0, 35], [2.0, 70], [3.0, 85], [4.0, 80], [6.0, 40], [8, 15],
                ],
                color: "#1d4ed8",
                label: "cortisol (relative units)",
              },
            ],
            points: [
              { at: [1.0, 80], label: "adrenaline peak" },
              { at: [3.0, 85], label: "cortisol peak" },
            ],
            caption: "Adrenaline spikes fast and fades; cortisol rises later and persists",
          }),
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "property",
                name: "Stress hormones",
                statement: "Peptide adrenaline = fast/short; steroid cortisol = slow/sustained.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Adrenaline peaks within ~0.5–1 h then falls rapidly; cortisol peaks later (~3 h) and stays elevated longer.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Adrenaline is a peptide hormone → surface receptors → fast second-messenger action.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Cortisol is a steroid → enters cells → changes gene expression → slower but longer-lasting.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Conclusion: the fast spike prepares for immediate action; the sustained cortisol supports prolonged mobilisation of energy.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "Adrenaline = rapid spike (peptide); cortisol = delayed sustained rise (steroid)",
            commonErrors: ["Describing the graph without linking to hormone mechanism."],
          },
        },
      ],
    },
  ],
};
